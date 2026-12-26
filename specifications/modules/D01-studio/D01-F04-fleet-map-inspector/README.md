# D01-F04 · Fleet map inspector

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**D01 · F013 · P0 · Step 15 · Implementation unverified**

Studio operator · Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice.

## Begin here

[Original requirement brief](../D01-F04-fleet-map-inspector.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-07](../../../modules/D02-simulation/PG-07-virtual-warehouse/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md), [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/studio/js/views.js with apps/bridge for new integrations`. Preserve equivalent working modules in the checkout.
- S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D01-F04` from the repository root. Check `npm run cases -- D01-F04` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
