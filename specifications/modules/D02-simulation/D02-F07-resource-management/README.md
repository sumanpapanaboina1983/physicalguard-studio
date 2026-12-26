# D02-F07 · Resource management

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D02 · F024 · P0 · Step 18 · Implementation unverified**

Robotics engineer · Exhaust capacity, cancel one run and admit one waiting run exactly once.

## Begin here

[Original requirement brief](../D02-F07-resource-management.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-19](../../../modules/D02-simulation/PG-19-experiment-playground/README.md), [PG-26](../../../modules/D07-experimentation/PG-26-parallel-experiments/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/WorkerBudget.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D02-F07` from the repository root. Check `npm run cases -- D02-F07` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
