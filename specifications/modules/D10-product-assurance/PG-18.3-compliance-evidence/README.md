# PG-18.3 · Compliance evidence

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

**D10 · F082 · P0 · Step 63 · Implementation unverified**

Independent reviewer · Each required row has a verified owner, timestamp, revision and accessible artifact.

## Begin here

[Original requirement brief](../PG-18.3-compliance-evidence.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md), [PG-18.2](../../../modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md), [PG-17.3](../../../modules/D10-product-assurance/PG-17.3-performance-cost/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-18.4](../../../modules/D10-product-assurance/PG-18.4-hackathon-submission/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `infrastructure/register.mjs and specifications/hackathon`. Preserve equivalent working modules in the checkout.
- Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-18.3` from the repository root. Check `npm run cases -- PG-18.3` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
