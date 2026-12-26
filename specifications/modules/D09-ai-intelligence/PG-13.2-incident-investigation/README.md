# PG-13.2 · Incident investigation

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**D09 · F071 · P1 · Step 78 · Implementation unverified**

Assisted engineer · An unacknowledged pause is described as pending and cites the proposal event.

## Begin here

[Original requirement brief](../PG-13.2-incident-investigation.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md), [RT-06](../../../modules/D05-runtime-intelligence/RT-06-incident-management/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — None. Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/advisory/src/IncidentExplainer.ts`. Preserve equivalent working modules in the checkout.
- S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-13.2` from the repository root. Check `npm run cases -- PG-13.2` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
