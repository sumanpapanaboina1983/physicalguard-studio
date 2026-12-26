# PG-05.1 · Assurance knowledge graph

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D06 · F050 · P0 · Step 36 · Implementation unverified**

Assurance engineer · Selecting controller shows the complete chain to a release with source IDs.

## Begin here

[Original requirement brief](../PG-05.1-assurance-knowledge-graph.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/assurance/src/DependencyGraph.ts`. Preserve equivalent working modules in the checkout.
- S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-05.1` from the repository root. Check `npm run cases -- PG-05.1` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
