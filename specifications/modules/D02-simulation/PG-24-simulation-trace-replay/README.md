# PG-24 · Simulation trace replay

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D02 · F023 · P0 · Step 16 · Implementation unverified**

Robotics engineer · Scrub to just before and after latch opening and obtain corresponding state in both renderers.

## Begin here

[Original requirement brief](../PG-24-simulation-trace-replay.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F05](../../../modules/D01-studio/D01-F05-comparative-visualization/README.md), [PG-03.2](../../../modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md), [PG-23.1](../../../modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md), [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md), [PG-08.3](../../../modules/D07-experimentation/PG-08.3-independent-evaluation/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/TraceRecorder.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-24` from the repository root. Check `npm run cases -- PG-24` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
