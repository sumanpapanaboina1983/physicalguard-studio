# PG-23.1 · Observe only mode

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D04 · F038 · P0 · Step 32 · Implementation unverified**

Policy author · M-002 v2 records would-deny and independently observed access in a sandbox.

## Begin here

[Original requirement brief](../PG-23.1-observe-only-mode.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/policy/src/ObservationInterceptor.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-23.1` from the repository root. Check `npm run cases -- PG-23.1` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
