# PG-06.2 · Evidence invalidation

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D06 · F053 · P0 · Step 41 · Implementation unverified**

Assurance engineer · EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer.

## Begin here

[Original requirement brief](../PG-06.2-evidence-invalidation.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md), [PG-06.4](../../../modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md), [PG-06.3](../../../modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/assurance/src/DispositionIndex.ts`. Preserve equivalent working modules in the checkout.
- S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-06.2` from the repository root. Check `npm run cases -- PG-06.2` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
