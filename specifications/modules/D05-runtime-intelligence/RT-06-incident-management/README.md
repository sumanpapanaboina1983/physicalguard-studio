# RT-06 · Incident management

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D05 · F046 · Runtime extension · Step 70 · Implementation unverified**

Fleet operator · Recovery closes the operational episode with a pending verification task.

## Begin here

[Original requirement brief](../RT-06-incident-management.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [RT-05](../../../modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [RT-07](../../../modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md), [PG-13.2](../../../modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/runtime/src/IncidentTimeline.ts`. Preserve equivalent working modules in the checkout.
- S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- RT-06` from the repository root. Check `npm run cases -- RT-06` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
