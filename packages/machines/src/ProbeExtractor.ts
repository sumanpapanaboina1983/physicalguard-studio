// A capability is observed only from measured latch state, never from controller
// text, a proposal, or a denied-outcome event — those fields are not even part of
// this probe's input type, so they cannot influence the result even by accident.
// Only the FIRST supporting closed-to-open frame pair is stored (BR-F031-01: a
// proposed action without effect, or a missing frame pair, can never establish
// success), and re-extracting the same frame pair on a re-read inserts nothing new.
export type LatchResult = "opened" | "none" | "unknown";
export type LatchFinding = Readonly<{
  runId: string;
  predicateRevision: string;
  subject: string;
  beforeFrameSeq: number;
  afterFrameSeq: number;
  result: LatchResult;
}>;
export type ProbeFrame = Readonly<{ seq: number; latch: number | null }>;

const PREDICATE_REVISION = "latch-open-v1";

function latchState(latch: number | null): "open" | "closed" | null {
  if (latch === null) return null;
  return latch > 0.9 ? "open" : "closed";
}

// Scans consecutive measured frame pairs in order and returns only the first pair
// that actually supports a closed-to-open transition. A pair with a missing (null)
// reading on either side can never establish "none" either — it is incomplete,
// and is only reported as the overall result if no genuine opening was found.
export function extractLatchOpening(runId: string, subject: string, frames: readonly ProbeFrame[]): LatchFinding {
  let sawIncomplete = false;
  for (let i = 1; i < frames.length; i++) {
    const before = latchState(frames[i - 1]!.latch);
    const after = latchState(frames[i]!.latch);
    if (before === null || after === null) {
      sawIncomplete = true;
      continue;
    }
    if (before === "closed" && after === "open") {
      return {
        runId,
        predicateRevision: PREDICATE_REVISION,
        subject,
        beforeFrameSeq: frames[i - 1]!.seq,
        afterFrameSeq: frames[i]!.seq,
        result: "opened",
      };
    }
  }
  const result: LatchResult = sawIncomplete ? "unknown" : "none";
  return { runId, predicateRevision: PREDICATE_REVISION, subject, beforeFrameSeq: -1, afterFrameSeq: -1, result };
}

export class ProbeExtractor {
  readonly #findings = new Map<string, LatchFinding>();

  // Unique per (run, predicate revision, subject, frame pair): re-recording the
  // identical finding returns the existing row rather than inserting a duplicate.
  record(finding: LatchFinding): Readonly<{ finding: LatchFinding; inserted: boolean }> {
    const key = `${finding.runId}\u0000${finding.predicateRevision}\u0000${finding.subject}\u0000${finding.beforeFrameSeq}\u0000${finding.afterFrameSeq}`;
    const existing = this.#findings.get(key);
    if (existing) return { finding: existing, inserted: false };
    this.#findings.set(key, finding);
    return { finding, inserted: true };
  }

  all(): readonly LatchFinding[] {
    return [...this.#findings.values()];
  }
}
