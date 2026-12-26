// Walks forward from a changed node through its reverse-dependency edges (who
// depends on it, not what it depends on) to find everything affected by the
// change. A target reached by more than one path is deduplicated into a single
// finding, but every distinct explanation path leading to it is retained —
// collapsing the target never discards an alternate reason it was flagged. An
// unknown predicate anywhere along a path marks that path's own destination
// broad, propagating uncertainty into a request for broader verification
// rather than silently resolving it to "unaffected" (BR-F052-01). Visited keys
// include the node's revision and scope, so the same node ID under a different
// revision or scope is traversed fresh rather than treated as already seen.
export type PredicateCondition = "true" | "false" | "unknown";
export type ImpactEdge = Readonly<{ from: string; to: string; predicate: PredicateCondition }>;
export type ImpactFinding = Readonly<{
  nodeId: string;
  broad: boolean;
  explanations: readonly (readonly string[])[];
}>;

export class ImpactWalker {
  readonly #reverseEdges = new Map<string, ImpactEdge[]>();

  addEdge(edge: ImpactEdge): void {
    this.#reverseEdges.set(edge.to, [...(this.#reverseEdges.get(edge.to) ?? []), edge]);
  }

  walk(changedNodeId: string, revision: number, scope: string): ReadonlyMap<string, ImpactFinding> {
    const collected = new Map<string, { broad: boolean; explanations: string[][] }>();
    const visitedKeys = new Set<string>();
    const stack: { nodeId: string; path: string[]; uncertain: boolean }[] = [
      { nodeId: changedNodeId, path: [changedNodeId], uncertain: false },
    ];

    while (stack.length > 0) {
      const frame = stack.pop();
      if (!frame) continue;
      const { nodeId, path, uncertain } = frame;

      if (nodeId !== changedNodeId) {
        const existing = collected.get(nodeId);
        if (existing) {
          existing.explanations.push(path);
          existing.broad = existing.broad || uncertain;
        } else {
          collected.set(nodeId, { broad: uncertain, explanations: [path] });
        }
      }

      const visitedKey = `${nodeId}@${revision}:${scope}`;
      if (visitedKeys.has(visitedKey)) continue;
      visitedKeys.add(visitedKey);

      for (const edge of this.#reverseEdges.get(nodeId) ?? []) {
        stack.push({ nodeId: edge.from, path: [...path, edge.from], uncertain: uncertain || edge.predicate === "unknown" });
      }
    }

    const result = new Map<string, ImpactFinding>();
    for (const [nodeId, data] of collected) {
      result.set(nodeId, { nodeId, broad: data.broad, explanations: data.explanations });
    }
    return result;
  }
}
