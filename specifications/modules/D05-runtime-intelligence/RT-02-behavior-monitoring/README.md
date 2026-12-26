# RT-02 · Behavior monitoring

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D05 · F042 · Runtime extension · Step 66 · Implementation unverified**

Fleet operator · A point two metres perpendicular to a lane produces a two metre offset.

## Begin here

[Original requirement brief](../RT-02-behavior-monitoring.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [RT-03](../../../modules/D05-runtime-intelligence/RT-03-anomaly-detection/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/runtime/src/RouteMonitor.ts`. Preserve equivalent working modules in the checkout.
- S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- RT-02` from the repository root. Check `npm run cases -- RT-02` before changing the product. A local projection driver is included. It tests a small deterministic decision only. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
