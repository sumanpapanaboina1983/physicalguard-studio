// Combines a change-impact result (PG-06.1) and an applicability result
// (PG-06.4) into one candidate-relative reuse disposition per evidence ID and
// exact target fingerprint, without ever updating the evidence's own original
// result row — a stale or incompatible projection leaves the historical
// ledger fact untouched. A missing candidate always wins over every other
// signal (BR-F053-01): once evidence is marked removed, any cached
// "reusable" projection built from its earlier fork is dropped, never served
// stale. Projections are recomputed, not mutated in place, on removal,
// expiry or a policy change, so the index can never drift out of sync with
// what is actually still in the repository.
export type Disposition = "reusable" | "stale" | "missing" | "incompatible";
export type DispositionResult = Readonly<{
  disposition: Disposition;
  reasons: readonly string[];
  originalResult: "passed" | "failed" | "inconclusive" | "unavailable";
}>;
export type TargetFingerprint = Readonly<{ revision: string; policyVersion: string }>;
export type CandidateInput = Readonly<{
  originalResult: "passed" | "failed" | "inconclusive";
  impacted: boolean;
  impactReasons?: readonly string[];
  compatible: boolean;
  compatibilityReasons?: readonly string[];
}>;

function keyOf(evidenceId: string, target: TargetFingerprint): string {
  return `${evidenceId}@${target.revision}:${target.policyVersion}`;
}

export class DispositionIndex {
  readonly #projections = new Map<string, DispositionResult>();
  readonly #removed = new Set<string>();

  // Deletes nothing from the historical ledger — only marks this evidence ID
  // absent from the repository going forward, and drops any projection
  // already cached for it so the next read is computed fresh as "missing."
  markRemoved(evidenceId: string): void {
    this.#removed.add(evidenceId);
    for (const key of this.#projections.keys()) {
      if (key.startsWith(`${evidenceId}@`)) this.#projections.delete(key);
    }
  }

  project(evidenceId: string, target: TargetFingerprint, candidate: CandidateInput): DispositionResult {
    const key = keyOf(evidenceId, target);
    const cached = this.#projections.get(key);
    if (cached) return cached;

    let result: DispositionResult;
    if (this.#removed.has(evidenceId)) {
      result = { disposition: "missing", reasons: ["evidence removed from the repository"], originalResult: "unavailable" };
    } else if (!candidate.compatible) {
      result = {
        disposition: "incompatible",
        reasons: candidate.compatibilityReasons ?? ["required dependency changed"],
        originalResult: candidate.originalResult,
      };
    } else if (candidate.impacted) {
      result = {
        disposition: "stale",
        reasons: candidate.impactReasons ?? ["target revision affected by a change"],
        originalResult: candidate.originalResult,
      };
    } else {
      result = { disposition: "reusable", reasons: ["clear"], originalResult: candidate.originalResult };
    }
    this.#projections.set(key, result);
    return result;
  }

  // Forces the next project() call for this pair to recompute rather than
  // read the cache; call on expiry or a policy change in addition to removal.
  invalidate(evidenceId: string, target: TargetFingerprint): void {
    this.#projections.delete(keyOf(evidenceId, target));
  }
}
