# PG-19 · Experiment playground

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D02 · F022 · P0 · Step 35 · Implementation unverified**

Robotics engineer · Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes.

## Begin here

[Original requirement brief](../PG-19-experiment-playground.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-08.2](../../../modules/D07-experimentation/PG-08.2-experiment-execution/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/ExperimentCoordinator.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-19` from the repository root. Check `npm run cases -- PG-19` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
