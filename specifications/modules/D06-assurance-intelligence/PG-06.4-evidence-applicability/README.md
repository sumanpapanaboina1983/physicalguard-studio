# PG-06.4 · Evidence applicability

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D06 · F055 · P0 · Step 40 · Implementation unverified**

Assurance engineer · A camera test with equal required inputs applies after an unrelated controller change.

## Begin here

[Original requirement brief](../PG-06.4-evidence-applicability.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-06.2](../../../modules/D06-assurance-intelligence/PG-06.2-evidence-invalidation/README.md), [PG-09.2](../../../modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/assurance/src/ApplicabilityChecker.ts`. Preserve equivalent working modules in the checkout.
- S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-06.4` from the repository root. Check `npm run cases -- PG-06.4` before changing the product. A local projection driver is included. It tests a small deterministic decision only. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
