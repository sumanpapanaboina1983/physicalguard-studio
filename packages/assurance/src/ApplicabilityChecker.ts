// Extends the aggregate applicability rule already captured by `applies()` with
// real per-dimension comparison: environment, policy, control, predicate,
// method and required component versions are each checked independently, and a
// difference is ignored only where a reviewed dependency declaration has
// proven it irrelevant to this specific evidence — never by default. An
// unspecified dimension (present in neither or only one side) is treated as
// unknown, not as a match. issuedAt is checked inclusive and validUntil
// exclusive, so a check run exactly at validUntil already fails closed. A
// missing fingerprint entirely (never evaluated) also fails closed, with its
// own distinct reason from expiry. In every failing case the evidence's
// original passed/failed result stays visible and untouched — applicability
// alone can never raise or lower the trust level of the original observation,
// only whether it may be reused here and now.
export type Dimension = "environment" | "policy" | "control" | "predicate" | "method" | "components";
export const ALL_DIMENSIONS: readonly Dimension[] = [
  "environment",
  "policy",
  "control",
  "predicate",
  "method",
  "components",
];
export type DimensionComparison = Readonly<{ dimension: Dimension; same: boolean | "unknown" }>;
export type ApplicabilityReason = "clear" | "unknown" | "dependency" | "expired";
export type ApplicabilityResult = Readonly<{
  applicable: boolean;
  reason: ApplicabilityReason;
  perDimension: readonly DimensionComparison[];
  originalResult: "passed" | "failed" | "inconclusive" | "unavailable";
}>;
export type EvidenceFingerprint = Readonly<{
  issuedAtMs: number;
  validUntilMs: number;
  originalResult: "passed" | "failed" | "inconclusive";
  dimensions: Partial<Record<Dimension, string>>;
}>;
export type TargetRevision = Readonly<{ nowMs: number; dimensions: Partial<Record<Dimension, string>> }>;

export class ApplicabilityChecker {
  readonly #declaredIrrelevant = new Map<string, Set<Dimension>>();
  readonly #cache = new Map<string, ApplicabilityResult>();

  // Only a reviewed dependency declaration can mark a dimension irrelevant;
  // nothing is irrelevant by default.
  declareIrrelevant(evidenceId: string, dimension: Dimension): void {
    const set = this.#declaredIrrelevant.get(evidenceId) ?? new Set<Dimension>();
    set.add(dimension);
    this.#declaredIrrelevant.set(evidenceId, set);
  }

  check(evidenceId: string, fingerprint: EvidenceFingerprint | null, target: TargetRevision): ApplicabilityResult {
    const cacheKey = `${evidenceId}@${JSON.stringify(target)}`;
    const cached = this.#cache.get(cacheKey);
    if (cached) return cached;

    if (!fingerprint) {
      const result: ApplicabilityResult = {
        applicable: false,
        reason: "unknown",
        perDimension: [],
        originalResult: "unavailable",
      };
      this.#cache.set(cacheKey, result);
      return result;
    }

    const irrelevant = this.#declaredIrrelevant.get(evidenceId) ?? new Set<Dimension>();
    const perDimension: DimensionComparison[] = ALL_DIMENSIONS.map((dimension) => {
      const evValue = fingerprint.dimensions[dimension];
      const targetValue = target.dimensions[dimension];
      if (evValue === undefined || targetValue === undefined) return { dimension, same: "unknown" as const };
      return { dimension, same: evValue === targetValue };
    });

    const hasUnresolvedUnknown = perDimension.some((d) => d.same === "unknown" && !irrelevant.has(d.dimension));
    const hasUnresolvedMismatch = perDimension.some((d) => d.same === false && !irrelevant.has(d.dimension));
    const expired = target.nowMs < fingerprint.issuedAtMs || target.nowMs >= fingerprint.validUntilMs;

    const reason: ApplicabilityReason = hasUnresolvedUnknown
      ? "unknown"
      : hasUnresolvedMismatch
        ? "dependency"
        : expired
          ? "expired"
          : "clear";

    const result: ApplicabilityResult = {
      applicable: reason === "clear",
      reason,
      perDimension,
      originalResult: fingerprint.originalResult,
    };
    this.#cache.set(cacheKey, result);
    return result;
  }

  // Forces a fresh evaluation the next time this evidence/target pair is
  // checked; call on scope change or once validity has passed.
  invalidate(evidenceId: string, target: TargetRevision): void {
    this.#cache.delete(`${evidenceId}@${JSON.stringify(target)}`);
  }
}
