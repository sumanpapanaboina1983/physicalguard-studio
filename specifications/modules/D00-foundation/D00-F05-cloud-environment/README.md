# D00-F05 · Cloud environment

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F005 · P0 · Step 9 · Implementation unverified**

Delivery engineer · A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data.

## Begin here

[Original requirement brief](../D00-F05-cloud-environment.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md), [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `infrastructure/aws and tools/build.mjs`. Preserve equivalent working modules in the checkout.
- S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F05` from the repository root. Check `npm run cases -- D00-F05` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
