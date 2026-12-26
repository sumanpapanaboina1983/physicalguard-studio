// Accumulates every unmet obligation for a release candidate in a fixed,
// deterministic order — active control, then each required test, then each
// reused evidence record, then each required assumption — so the same
// candidate always produces the same reasons regardless of what order its
// own fields were constructed or iterated in. A single missing prerequisite
// holds with exactly that reason; a complete suite still holds if even one
// required assumption is missing, independent of every test and evidence
// check already passing (BR-F065-01). This gate never writes an approval and
// never issues a passport — it only ever returns held or eligible with
// reasons, next checks, and a canonical fingerprint binding the assessment to
// the exact rule, graph, evidence and expiry it was computed against.
export type ReleaseGateStatus = "eligible" | "held";
export type ReleaseCandidate = Readonly<{
  controlActive: boolean;
  requiredTests: Readonly<Record<string, boolean>>;
  reusedEvidence: Readonly<Record<string, boolean>>;
  requiredAssumptions: readonly string[];
  heldAssumptions: readonly string[];
  ruleVersion: string;
  graphVersion: string;
  evidenceIds: readonly string[];
  expiryMs: number;
}>;
export type ReleaseAssessment = Readonly<{
  gate: ReleaseGateStatus;
  reasons: readonly string[];
  nextChecks: readonly string[];
  fingerprint: string;
}>;

function sortedEntries(record: Readonly<Record<string, boolean>>): readonly [string, boolean][] {
  return Object.entries(record).sort(([a], [b]) => a.localeCompare(b));
}

export class ReleaseGate {
  assess(candidate: ReleaseCandidate): ReleaseAssessment {
    const reasons: string[] = [];

    if (!candidate.controlActive) reasons.push("control");
    for (const [testId, passed] of sortedEntries(candidate.requiredTests)) {
      if (!passed) reasons.push(testId);
    }
    for (const [evidenceId, reused] of sortedEntries(candidate.reusedEvidence)) {
      if (!reused) reasons.push(evidenceId);
    }
    const held = new Set(candidate.heldAssumptions);
    for (const assumptionId of [...candidate.requiredAssumptions].sort()) {
      if (!held.has(assumptionId)) reasons.push(assumptionId);
    }

    return {
      gate: reasons.length === 0 ? "eligible" : "held",
      reasons,
      nextChecks: reasons.slice(1),
      fingerprint: this.#fingerprint(candidate),
    };
  }

  #fingerprint(candidate: ReleaseCandidate): string {
    return [
      candidate.ruleVersion,
      candidate.graphVersion,
      [...candidate.evidenceIds].sort().join(","),
      candidate.expiryMs,
    ].join("|");
  }
}
