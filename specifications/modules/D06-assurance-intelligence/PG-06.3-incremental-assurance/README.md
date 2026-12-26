# PG-06.3 · Incremental assurance

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D06 · F054 · P0 · Step 42 · Implementation unverified**

Assurance engineer · Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation.

## Begin here

[Original requirement brief](../PG-06.3-incremental-assurance.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-08.4](../../../modules/D07-experimentation/PG-08.4-targeted-regression/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/assurance/src/IncrementalResolver.ts`. Preserve equivalent working modules in the checkout.
- S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-06.3` from the repository root. Check `npm run cases -- PG-06.3` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
