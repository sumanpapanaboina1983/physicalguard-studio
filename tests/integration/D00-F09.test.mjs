// Integration: the real file-backed, lock-protected reservation journal, racing genuine
// OS threads (not just sequential async calls in one event loop) for the last unit.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { Worker } from "node:worker_threads";
import { reserve, reconcile, optionalWorkDisabled } from "../../infrastructure/aws/budget.mjs";

async function journal() {
  const dir = await mkdtemp(path.join(tmpdir(), "pg-budget-"));
  return { journalFile: path.join(dir, "journal.json"), lockDir: path.join(dir, "lock"), dir };
}

const WORKER_SRC = `
import { parentPort, workerData } from "node:worker_threads";
import { reserve } from ${JSON.stringify(new URL("../../infrastructure/aws/budget.mjs", import.meta.url).href)};
parentPort.postMessage(reserve(workerData));
`;

function reserveInThread(args) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("data:text/javascript," + encodeURIComponent(WORKER_SRC)), {
      workerData: args,
    });
    worker.once("message", (msg) => {
      resolve(msg);
      worker.terminate();
    });
    worker.once("error", reject);
  });
}

test("AC-F009-02/03: nine of ten units settled, racing two more one-unit reservations (real OS threads) yields exactly one winner, and retrying the winner never spends again", async (t) => {
  const { journalFile, lockDir, dir } = await journal();
  t.after(() => rm(dir, { recursive: true, force: true }));
  // Pre-settle 9 of 10 units via nine sequential reservations immediately reconciled.
  for (let i = 0; i < 9; i++) {
    const key = "seed-" + i;
    reserve({ journalFile, lockDir, known: true, limit: 10, units: 1, key, digest: "d" });
    reconcile({ journalFile, lockDir, key, settledUnits: 1 });
  }
  const base = { journalFile, lockDir, known: true, limit: 10, units: 1 };
  const [a, b] = await Promise.all([
    reserveInThread({ ...base, key: "final-a", digest: "da" }),
    reserveInThread({ ...base, key: "final-b", digest: "db" }),
  ]);
  const decisions = [a.decision, b.decision];
  assert.equal(decisions.filter((d) => d === "reserve").length, 1, "exactly one of the two races reserves the last unit");
  assert.equal(decisions.filter((d) => d === "deny").length, 1);
  // Retrying whichever key won never spends again (idempotent replay).
  const winnerKey = a.decision === "reserve" ? "final-a" : "final-b";
  const winnerDigest = a.decision === "reserve" ? "da" : "db";
  const replay = reserve({ ...base, key: winnerKey, digest: winnerDigest });
  const winnerResult = a.decision === "reserve" ? a : b;
  assert.deepEqual(replay, winnerResult);
  assert.ok(optionalWorkDisabled({ journalFile, lockDir, limit: 10 }), "later optional work is disabled once the allowance is exhausted");
});

test("AC-F009-02/06: an unknown allowance always denies the paid path without crashing the local demo", () => {
  const result = reserve({ journalFile: "/nonexistent/journal.json", lockDir: "/nonexistent/lock", known: false, limit: 0, units: 1, key: "k", digest: "d" });
  assert.deepEqual(result, { decision: "unknown", remaining: -1 });
});

test("AC-F009-02/06: a delayed provider reconciliation settles the exact held amount without double counting", async (t) => {
  const { journalFile, lockDir, dir } = await journal();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const base = { journalFile, lockDir, known: true, limit: 10, units: 4, key: "delayed", digest: "d" };
  const result = reserve(base);
  assert.equal(result.decision, "reserve");
  const outcome = reconcile({ journalFile, lockDir, key: "delayed", settledUnits: 4 });
  assert.deepEqual(outcome, { reconciled: true, settled: 4 });
  // Reconciling the same key again (a duplicate delayed receipt) is a no-op, not a double count.
  assert.deepEqual(reconcile({ journalFile, lockDir, key: "delayed", settledUnits: 4 }), { reconciled: false });
});
