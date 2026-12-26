# RT-08 · ROS 2 and Open-RMF integration

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D05 · F048 · Later · Step 82 · Implementation unverified**

Fleet operator · A known recorded pose renders in the correct warehouse lane with recording provenance.

## Begin here

[Original requirement brief](../RT-08-ros2-rmf-integration.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [RT-01](../../../modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — None. Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/runtime/src/RecordedFleetBridge.ts`. Preserve equivalent working modules in the checkout.
- Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- RT-08` from the repository root. Check `npm run cases -- RT-08` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
