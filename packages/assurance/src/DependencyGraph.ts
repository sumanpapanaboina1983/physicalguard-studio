// Models the assurance chain (component, capability, assumption, claim,
// control, scenario, evidence, decision) as directed, scoped edges with a
// forward and reverse adjacency index. A dependency edge is validated in this
// order: both endpoints must already exist (no dangling edges), the kind pairing
// must be a legal dependency relation, and adding it must not close a cycle —
// checked by an iterative (stack-based, not recursive) traversal over only
// dependency edges. A descriptive cross-link (e.g. a claim referencing an
// earlier claim) is excluded from dependency ordering entirely: it is never
// subject to the type or cycle check, only the dangling-endpoint check, so a
// descriptive reference back to an earlier node is always safe to add. Any
// rejected edge leaves the graph exactly as it was — nothing is committed until
// every check passes.
export type NodeKind =
  | "component"
  | "capability"
  | "assumption"
  | "claim"
  | "control"
  | "scenario"
  | "evidence"
  | "decision";
export type EdgeRelation = "dependency" | "descriptive";
export type GraphNode = Readonly<{ id: string; kind: NodeKind }>;
export type GraphEdge = Readonly<{ from: string; to: string; relation: EdgeRelation }>;
export type EdgeRejection =
  | Readonly<{ accepted: false; reason: "dangling" }>
  | Readonly<{ accepted: false; reason: "type" }>
  | Readonly<{ accepted: false; reason: "cycle" }>
  | Readonly<{ accepted: true }>;

const LEGAL_DEPENDENCY_PAIRS = new Set<string>([
  "component:capability",
  "capability:control",
  "control:assumption",
  "assumption:scenario",
  "scenario:decision",
  "decision:control",
  "claim:evidence",
]);

export class DependencyGraph {
  readonly #nodes = new Map<string, GraphNode>();
  readonly #forward = new Map<string, GraphEdge[]>();
  readonly #reverse = new Map<string, GraphEdge[]>();
  readonly #descriptive: GraphEdge[] = [];

  addNode(node: GraphNode): void {
    this.#nodes.set(node.id, node);
  }

  node(id: string): GraphNode | undefined {
    return this.#nodes.get(id);
  }

  #createsCycle(from: string, to: string): boolean {
    if (from === to) return true;
    const stack = [to];
    const visited = new Set<string>();
    while (stack.length > 0) {
      const current = stack.pop()!;
      if (current === from) return true;
      if (visited.has(current)) continue;
      visited.add(current);
      for (const edge of this.#forward.get(current) ?? []) stack.push(edge.to);
    }
    return false;
  }

  addEdge(edge: GraphEdge): EdgeRejection {
    const fromNode = this.#nodes.get(edge.from);
    const toNode = this.#nodes.get(edge.to);
    if (!fromNode || !toNode) return { accepted: false, reason: "dangling" };

    if (edge.relation === "descriptive") {
      this.#descriptive.push(edge);
      return { accepted: true };
    }

    if (!LEGAL_DEPENDENCY_PAIRS.has(`${fromNode.kind}:${toNode.kind}`)) {
      return { accepted: false, reason: "type" };
    }
    if (this.#createsCycle(edge.from, edge.to)) {
      return { accepted: false, reason: "cycle" };
    }

    this.#forward.set(edge.from, [...(this.#forward.get(edge.from) ?? []), edge]);
    this.#reverse.set(edge.to, [...(this.#reverse.get(edge.to) ?? []), edge]);
    return { accepted: true };
  }

  // Immutable, stable-ID-sorted adjacency, dependency edges only.
  forwardAdjacency(id: string): readonly string[] {
    return (this.#forward.get(id) ?? []).map((e) => e.to).slice().sort();
  }

  reverseAdjacency(id: string): readonly string[] {
    return (this.#reverse.get(id) ?? []).map((e) => e.from).slice().sort();
  }

  descriptiveLinks(): readonly GraphEdge[] {
    return [...this.#descriptive];
  }

  // Iterative forward traversal visiting each reachable node exactly once.
  reachableForward(id: string): readonly string[] {
    const visited = new Set<string>();
    const stack = [id];
    while (stack.length > 0) {
      const current = stack.pop()!;
      if (visited.has(current)) continue;
      visited.add(current);
      for (const edge of this.#forward.get(current) ?? []) stack.push(edge.to);
    }
    visited.delete(id);
    return [...visited].sort();
  }
}
