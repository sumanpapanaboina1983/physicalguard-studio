# D00-F02 · Toolkit setup

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F002 · P0 · Step 2 · Implementation unverified**

Delivery engineer · A fresh Claude session discovers aws-amplify and its action links to an actual revision.

## Begin here

[Original requirement brief](../D00-F02-toolkit-setup.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F01](../../../modules/D00-foundation/D00-F01-hackathon-compliance/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `specifications/hackathon/toolkit-usage-evidence.md`. Preserve equivalent working modules in the checkout.
- Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F02` from the repository root. Check `npm run cases -- D00-F02` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

Read [the AWS CLI setup, installation command and evidence procedure](../../../hackathon/toolkit-usage-evidence.md) before changing configuration.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
