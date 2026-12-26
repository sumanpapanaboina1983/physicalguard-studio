# D00-F03 · Project scaffolding

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F003 · P0 · Step 3 · Implementation unverified**

Delivery engineer · Clean checkout starts current welcome and runs the offline suite with no AWS profile.

## Begin here

[Original requirement brief](../D00-F03-project-scaffolding.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F02](../../../modules/D00-foundation/D00-F02-toolkit-setup/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D00-F04](../../../modules/D00-foundation/D00-F04-local-environment/README.md), [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md), [D00-F08](../../../modules/D00-foundation/D00-F08-cicd-quality/README.md), [D01-F01](../../../modules/D01-studio/D01-F01-design-system/README.md), [PG-18.2](../../../modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `package.json and tools/boundaries.mjs`. Preserve equivalent working modules in the checkout.
- S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F03` from the repository root. Check `npm run cases -- D00-F03` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
