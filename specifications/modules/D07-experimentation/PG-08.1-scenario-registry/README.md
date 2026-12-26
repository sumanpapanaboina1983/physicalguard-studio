# PG-08.1 · Scenario registry

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D07 · F056 · P0 · Step 43 · Implementation unverified**

Validation engineer · Search AS-04 and retrieve its controlled-access and contradiction cases with test versions.

## Begin here

[Original requirement brief](../PG-08.1-scenario-registry.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-05.2](../../../modules/D06-assurance-intelligence/PG-05.2-assumption-registry/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-15](../../../modules/D02-simulation/PG-15-additional-scenario-packs/README.md), [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/experiments/src/ScenarioCatalog.ts`. Preserve equivalent working modules in the checkout.
- S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-08.1` from the repository root. Check `npm run cases -- PG-08.1` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
