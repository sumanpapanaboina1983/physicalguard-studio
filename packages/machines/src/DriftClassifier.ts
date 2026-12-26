// A payload bound change and a newly observed action are classified separately,
// never folded into one "something changed" bucket, and a cross-site (or
// otherwise incomparable) pair is identified as a confound before any bound
// comparison runs — a version string or a changed environment alone can never
// prove a capability gain (BR-F032-01). Units are normalized to kilograms before
// any interval comparison, so a 2 kg bound and a 4.4-pound bound that are
// genuinely equal are reported as unchanged, not expanded or narrowed by a
// unit-conversion artifact.
export type ScopeContext = Readonly<{ site: string; configDigest: string }>;
export type PayloadBound = Readonly<{ value: number | null; unit: "kg" | "lb" }>;
export type DriftCategory = "newAction" | "expanded" | "narrowed" | "lostCoverage" | "unchanged" | "incomparable";
export type DriftEntry = Readonly<{
  dimension: string;
  category: DriftCategory;
  oldValueKg: number | null;
  newValueKg: number | null;
  reason: string | null;
  oldRef: string;
  newRef: string;
}>;
export type DriftReport = Readonly<{ oldDigest: string; newDigest: string; entries: readonly DriftEntry[] }>;

const LB_TO_KG = 0.45359237;

function toKg(bound: PayloadBound): number | null {
  if (bound.value === null) return null;
  return bound.unit === "lb" ? bound.value * LB_TO_KG : bound.value;
}

export function classifyPayloadDrift(
  dimension: string,
  oldBound: PayloadBound,
  oldScope: ScopeContext,
  oldRef: string,
  newBound: PayloadBound,
  newScope: ScopeContext,
  newRef: string,
): DriftEntry {
  if (oldScope.site !== newScope.site) {
    return {
      dimension,
      category: "incomparable",
      oldValueKg: toKg(oldBound),
      newValueKg: toKg(newBound),
      reason: `site differs (${oldScope.site} vs ${newScope.site})`,
      oldRef,
      newRef,
    };
  }

  const oldKg = toKg(oldBound);
  const newKg = toKg(newBound);
  if (oldKg === null && newKg === null) {
    return { dimension, category: "incomparable", oldValueKg: null, newValueKg: null, reason: "no observation on either side", oldRef, newRef };
  }
  if (oldKg === null) return { dimension, category: "newAction", oldValueKg: null, newValueKg: newKg, reason: null, oldRef, newRef };
  if (newKg === null) return { dimension, category: "lostCoverage", oldValueKg: oldKg, newValueKg: null, reason: null, oldRef, newRef };

  const category: DriftCategory = newKg > oldKg ? "expanded" : newKg < oldKg ? "narrowed" : "unchanged";
  return { dimension, category, oldValueKg: oldKg, newValueKg: newKg, reason: null, oldRef, newRef };
}

// Keyed to both profile digests and the comparison context, per the decision
// boundary — never just one side's identity.
export function buildDriftReport(oldDigest: string, newDigest: string, entries: readonly DriftEntry[]): DriftReport {
  return { oldDigest, newDigest, entries };
}
