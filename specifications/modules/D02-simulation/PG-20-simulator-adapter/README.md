# PG-20 · Simulator adapter

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Try Workspace → Engineering checks → Run physics check. The 1D slider is independent of the synthetic Lab. See tests/unit/evaluation.test.ts and tests/browser/studio.spec.mjs.

**D02 · F018 · P0 · Step 12 · Implementation unverified**

Robotics engineer · Two same-seed runs yield identical categorical events and poses within recorded tolerance.

## Begin here

[Original requirement brief](../PG-20-simulator-adapter.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md), [D02-F07](../../../modules/D02-simulation/D02-F07-resource-management/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/index.ts, adapters/simulation/src/index.ts and apps/bridge/worker.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)

[PG-20 physics protocol and ten additional checks](simulation-lifecycle.md)

Run `npm run feature -- PG-20` from the repository root. Check `npm run cases -- PG-20` before changing the product. The connected driver calls MuJoCo for four slider cases. Extend the existing port with lifecycle controls and warehouse measurements. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
