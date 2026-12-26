# RT-05 · Governed command gateway

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D05 · F045 · Runtime extension · Step 69 · Implementation unverified**

Fleet operator · One approved simulated pause produces one send and a matching acknowledgment.

## Begin here

[Original requirement brief](../RT-05-governed-command-gateway.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [RT-04](../../../modules/D05-runtime-intelligence/RT-04-intervention-management/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [RT-06](../../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/runtime/src/CommandGateway.ts`. Preserve equivalent working modules in the checkout.
- S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- RT-05` from the repository root. Check `npm run cases -- RT-05` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
