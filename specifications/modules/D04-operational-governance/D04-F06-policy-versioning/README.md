# D04-F06 · Policy versioning

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**D04 · F040 · P0 · Step 33 · Implementation unverified**

Policy author · Only a confirmed revision affects active decisions and history still shows previous rules.

## Begin here

[Original requirement brief](../D04-F06-policy-versioning.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-04.1](../../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md), [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/policy/src/PolicyPublisher.ts`. Preserve equivalent working modules in the checkout.
- S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D04-F06` from the repository root. Check `npm run cases -- D04-F06` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
