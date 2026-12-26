# RT-01 · Fleet telemetry

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D05 · F041 · Runtime extension · Step 65 · Implementation unverified**

Fleet operator · Interleaved Relay and Atlas samples populate separate inspectors.

## Begin here

[Original requirement brief](../RT-01-fleet-telemetry.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md), [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [RT-02](../../../modules/D05-runtime-intelligence/RT-02-behavior-monitoring/README.md), [RT-08](../../../modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/runtime/src/TelemetryReducer.ts`. Preserve equivalent working modules in the checkout.
- S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- RT-01` from the repository root. Check `npm run cases -- RT-01` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
