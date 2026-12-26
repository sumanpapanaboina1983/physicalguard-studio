# PG-18.2 · Engineering documentation

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

**D10 · F081 · P0 · Step 62 · Implementation unverified**

Independent reviewer · Another reader reproduces the local fixture and identifies where synthetic observations originate.

## Begin here

[Original requirement brief](../PG-18.2-engineering-documentation.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-18.3](../../../modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `README.md and specifications/hackathon`. Preserve equivalent working modules in the checkout.
- Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-18.2` from the repository root. Check `npm run cases -- PG-18.2` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
