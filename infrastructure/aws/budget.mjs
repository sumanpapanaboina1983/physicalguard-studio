// Local, file-backed, cross-process-safe quota reservation for gating optional paid AWS
// work (e.g. an Amplify deploy) behind a synthetic monthly allowance. Never calls AWS.
// Fails closed on an unknown allowance. Holds uncertain provider charges for
// reconciliation instead of freeing them on a timeout.
import { mkdirSync, rmdirSync, readFileSync, writeFileSync, existsSync, renameSync } from "node:fs";
import { costGate } from "../../packages/core/decision-probes.mjs";

function withLock(lockDir, fn) {
  // Atomic mkdir is an exclusive lock across processes and concurrent async callers alike:
  // exactly one caller's mkdir can succeed when two race for the same directory.
  const deadline = Date.now() + 5000;
  for (;;) {
    try {
      mkdirSync(lockDir);
      break;
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      if (Date.now() > deadline) throw Error("LOCK_TIMEOUT");
    }
  }
  try {
    return fn();
  } finally {
    rmdirSync(lockDir);
  }
}

function loadJournal(file) {
  if (!existsSync(file)) return { settled: 0, reservations: [] };
  return JSON.parse(readFileSync(file, "utf8"));
}

function saveJournal(file, journal) {
  const tmp = file + ".tmp-" + process.pid + "-" + Math.random().toString(36).slice(2);
  writeFileSync(tmp, JSON.stringify(journal));
  renameSync(tmp, file);
}

export function reserve({ journalFile, lockDir, known, limit, units, key, digest }) {
  if (!known) return { decision: "unknown", remaining: -1 };
  return withLock(lockDir, () => {
    const journal = loadJournal(journalFile);
    const existing = journal.reservations.find((r) => r.key === key);
    if (existing) {
      if (existing.digest !== digest) throw Object.assign(Error("KEY_REUSED"), { code: "KEY_REUSED" });
      // Replaying the same idempotency key + digest never spends again.
      return { decision: existing.decision, remaining: existing.remaining };
    }
    const outstanding = journal.reservations
      .filter((r) => r.status === "pending")
      .reduce((sum, r) => sum + r.units, 0);
    const used = journal.settled + outstanding;
    const result = costGate({ known, limit, used, units });
    journal.reservations.push({
      key,
      digest,
      units,
      decision: result.decision,
      remaining: result.remaining,
      status: result.decision === "reserve" ? "pending" : "denied",
    });
    saveJournal(journalFile, journal);
    return result;
  });
}

export function reconcile({ journalFile, lockDir, key, settledUnits }) {
  // A delayed provider receipt confirms actual usage for a held reservation: settle it with
  // the provider's own number, exactly once, never by re-adding the original hold blindly.
  return withLock(lockDir, () => {
    const journal = loadJournal(journalFile);
    const r = journal.reservations.find((x) => x.key === key);
    if (!r || r.status !== "pending") return { reconciled: false };
    r.status = "settled";
    journal.settled += settledUnits;
    saveJournal(journalFile, journal);
    return { reconciled: true, settled: journal.settled };
  });
}

export function optionalWorkDisabled({ journalFile, lockDir, limit }) {
  // True once settled + every outstanding pending reservation already reaches the limit:
  // later optional (paid) work has nothing left to reserve against.
  return withLock(lockDir, () => {
    const journal = loadJournal(journalFile);
    const outstanding = journal.reservations
      .filter((r) => r.status === "pending")
      .reduce((sum, r) => sum + r.units, 0);
    return journal.settled + outstanding >= limit;
  });
}
