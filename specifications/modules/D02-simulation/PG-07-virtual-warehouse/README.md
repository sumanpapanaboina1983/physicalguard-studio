# PG-07 · Virtual warehouse

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D02 · F019 · P0 · Step 14 · Implementation unverified**

Robotics engineer · A parcel moves from the correct aisle to staging after a valid pick and place.

## Begin here

[Original requirement brief](../PG-07-virtual-warehouse.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F04](../../../modules/D01-studio/D01-F04-fleet-map-inspector/README.md), [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/WarehouseModel.ts`. Preserve equivalent working modules in the checkout.
- S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-07` from the repository root. Check `npm run cases -- PG-07` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
