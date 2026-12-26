# D01-F08 · Guided demo

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**D01 · F017 · P0 · Step 56 · Implementation unverified**

Studio operator · A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge.

## Begin here

[Original requirement brief](../D01-F08-guided-demo.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D01-F05](../../../modules/D01-studio/D01-F05-comparative-visualization/README.md), [D01-F06](../../../modules/D01-studio/D01-F06-assurance-graph-visualization/README.md), [PG-11.3](../../../modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md), [PG-16](../../../modules/D07-experimentation/PG-16-benchmarking/README.md), [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-17.1](../../../modules/D10-product-assurance/PG-17.1-integrated-testing/README.md), [PG-17.4](../../../modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/studio/js/views.js with apps/bridge for new integrations`. Preserve equivalent working modules in the checkout.
- S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D01-F08` from the repository root. Check `npm run cases -- D01-F08` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
