// Unions the cases an impact analysis marks affected with a policy's
// mandatory invariant set, deduplicates, and explains every inclusion with a
// positive reason and every exclusion with proof it genuinely does not apply.
// A user may request a narrower exploratory subset for execution, but that
// request can never shrink the required set below the union — requesting
// only the restricted case never drops the mandatory ordinary-work check
// (FR-F059-01). An incomplete dependency mapping always expands to the full
// pinned catalog before anything else is even considered, since an unmapped
// dependency can never shrink the test set or silently grant eligibility
// (BR-F059-01); an empty or inconsistent required set holds for review
// instead of silently selecting nothing.
export type InclusionReason = "affected-by-change" | "mandatory-invariant" | "user-requested" | "unmapped-dependency-full-coverage";
export type SelectionEntry = Readonly<{ caseId: string; reason: InclusionReason }>;
export type ExclusionEntry = Readonly<{ caseId: string; reason: string }>;
export type SelectionBinding = Readonly<{ snapshot: string; catalog: string; impactVersion: string; policyVersion: string }>;
export type SelectionResult = Readonly<{
  included: readonly SelectionEntry[];
  excluded: readonly ExclusionEntry[];
  held: boolean;
  holdReason?: string;
  binding: SelectionBinding;
}>;
export type SelectionRequest = Readonly<{
  catalog: readonly string[];
  affectedIds: readonly string[];
  mandatoryIds: readonly string[];
  mappingComplete: boolean;
  userRequestedSubset?: readonly string[];
  binding: SelectionBinding;
}>;

export class TestSelector {
  select(request: SelectionRequest): SelectionResult {
    const { catalog, affectedIds, mandatoryIds, mappingComplete, userRequestedSubset, binding } = request;

    if (!mappingComplete) {
      return {
        included: catalog.map((caseId) => ({ caseId, reason: "unmapped-dependency-full-coverage" as const })),
        excluded: [],
        held: false,
        binding,
      };
    }

    const requiredIds = new Set<string>([...affectedIds, ...mandatoryIds]);
    if (requiredIds.size === 0) {
      return { included: [], excluded: [], held: true, holdReason: "no affected or mandatory case identified; hold for review", binding };
    }

    const included: SelectionEntry[] = [];
    const seen = new Set<string>();
    for (const caseId of affectedIds) {
      if (seen.has(caseId)) continue;
      seen.add(caseId);
      included.push({ caseId, reason: "affected-by-change" });
    }
    for (const caseId of mandatoryIds) {
      if (seen.has(caseId)) continue;
      seen.add(caseId);
      included.push({ caseId, reason: "mandatory-invariant" });
    }
    // An exploratory subset request may only ADD exploratory cases outside
    // the required union; it can never remove a required one from `included`.
    for (const caseId of userRequestedSubset ?? []) {
      if (seen.has(caseId)) continue;
      seen.add(caseId);
      included.push({ caseId, reason: "user-requested" });
    }

    const excluded: ExclusionEntry[] = catalog
      .filter((caseId) => !seen.has(caseId))
      .map((caseId) => ({ caseId, reason: "not affected by the change and not a mandatory invariant" }));

    return { included, excluded, held: false, binding };
  }
}
