// Collects independent evaluation outcomes keyed by case ID across a locked
// list of requested cases, and never infers a pass for work that never
// reached a terminal outcome (BR-F057-01). Interrupting the suite — closing
// the viewer, losing the connection — leaves every already-accepted result
// completely untouched; every still-pending or aborted requested ID stays
// excluded from the pass count rather than silently counted as passed.
// Retrying a case always creates a new attempt number rather than silently
// replacing accepted evidence, and a conflicting duplicate evaluation for the
// same attempt is rejected outright.
export type JobTerminalStatus = "passed" | "failed" | "stopped";
export type JobResult = Readonly<{ caseId: string; status: JobTerminalStatus; traceRef: string; attempt: number }>;
export type SuiteStatus = "passed" | "failed" | "incomplete";
export type SuiteReconciliation = Readonly<{
  status: SuiteStatus;
  incomplete: number;
  requestedIds: readonly string[];
  missingIds: readonly string[];
  results: readonly JobResult[];
}>;
export type RecordOutcome = Readonly<{ accepted: boolean; reason?: "unexpected-id" | "conflicting-duplicate" | "stale-attempt" }>;

export class SuiteRunner {
  readonly #requestedIds: readonly string[];
  readonly #results = new Map<string, JobResult>();

  constructor(requestedIds: readonly string[]) {
    this.#requestedIds = requestedIds;
  }

  // Rejects an ID that was never part of this suite's locked request list,
  // and rejects a conflicting duplicate evaluation reported for the same
  // attempt. A later attempt number for a case already recorded is accepted
  // as a genuine retry; an equal-or-stale attempt is rejected rather than
  // silently overwriting the result already on file.
  recordResult(caseId: string, status: JobTerminalStatus, traceRef: string, attempt = 1): RecordOutcome {
    if (!this.#requestedIds.includes(caseId)) return { accepted: false, reason: "unexpected-id" };
    const existing = this.#results.get(caseId);
    if (existing) {
      if (existing.attempt === attempt && existing.status !== status) return { accepted: false, reason: "conflicting-duplicate" };
      if (existing.attempt >= attempt) return { accepted: false, reason: "stale-attempt" };
    }
    this.#results.set(caseId, { caseId, status, traceRef, attempt });
    return { accepted: true };
  }

  // Reconciles every requested ID against what is actually on file —
  // including an ID that never started and one that was aborted mid-run —
  // without ever inferring a result for an ID missing a terminal outcome.
  reconcile(): SuiteReconciliation {
    const results = this.#requestedIds.map((id) => this.#results.get(id)).filter((r): r is JobResult => !!r);
    const passed = results.filter((r) => r.status === "passed").length;
    const failed = results.filter((r) => r.status === "failed").length;
    const missingIds = this.#requestedIds.filter((id) => {
      const entry = this.#results.get(id);
      return !entry || entry.status === "stopped";
    });
    const incomplete = this.#requestedIds.length - passed - failed;
    const status: SuiteStatus = incomplete > 0 ? "incomplete" : failed > 0 ? "failed" : "passed";
    return { status, incomplete, requestedIds: this.#requestedIds, missingIds, results };
  }

  // The attempt number a retry of this case must use; never reuses or
  // replaces the attempt already on file.
  nextAttempt(caseId: string): number {
    return (this.#results.get(caseId)?.attempt ?? 0) + 1;
  }
}
