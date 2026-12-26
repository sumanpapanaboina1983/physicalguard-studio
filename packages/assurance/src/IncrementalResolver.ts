// Reuses a proven node's cached gate requirements only when its input digest
// (the versions of everything it actually depends on) still matches, and its
// coverage of the dependency set is fully known. Coverage uncertainty, a
// mismatched or corrupted digest, or no cold path at all each force a fresh
// computation rather than trusting a cache entry by assumption (BR-F054-01) —
// a cold run itself cannot cure missing proof. A full re-publish of many
// entries at once is committed as a single atomic swap, so a reader never
// observes a half-written generation.
export type NodeId = string;
export type CacheEntry = Readonly<{
  inputDigest: string;
  requiredCases: readonly string[];
  reasons: readonly string[];
  expiryMs: number;
}>;
export type ColdResult = Readonly<{ requiredCases: readonly string[]; reasons: readonly string[] }>;
export type ResolutionPath = "incremental" | "cold" | "hold";
export type Resolution = Readonly<{
  path: ResolutionPath;
  requiredCases: readonly string[];
  reasons: readonly string[];
}>;

function sortedUnique(values: readonly string[]): readonly string[] {
  return [...new Set(values)].sort();
}

export class IncrementalResolver {
  #generation: ReadonlyMap<NodeId, CacheEntry> = new Map();

  // Replaces the whole cache generation at once from a freshly built map, so
  // a reader observing between individual entry writes can never happen —
  // there is no intermediate state to observe.
  replaceGeneration(entries: ReadonlyMap<NodeId, CacheEntry>): void {
    this.#generation = new Map(entries);
  }

  resolve(
    nodeId: NodeId,
    opts: { currentDigest: string; coverageKnown: boolean; nowMs: number; coldCompute: (() => ColdResult) | null },
  ): Resolution {
    if (!opts.coldCompute) return { path: "hold", requiredCases: [], reasons: ["cold path unavailable"] };

    const cached = this.#generation.get(nodeId);
    const cacheUsable =
      opts.coverageKnown && !!cached && cached.inputDigest === opts.currentDigest && opts.nowMs < cached.expiryMs;

    if (cacheUsable && cached) {
      return { path: "incremental", requiredCases: sortedUnique(cached.requiredCases), reasons: sortedUnique(cached.reasons) };
    }

    const cold = opts.coldCompute();
    return { path: "cold", requiredCases: sortedUnique(cold.requiredCases), reasons: sortedUnique(cold.reasons) };
  }
}
