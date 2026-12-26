# D00-F01 · Hackathon compliance

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F001 · P0 · Step 1 · Implementation unverified**

Delivery engineer · One declared category and an assigned row per HC item produce a reviewable tracker.

## Begin here

[Original requirement brief](../D00-F01-hackathon-compliance.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires None. Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D00-F02](../../../modules/D00-foundation/D00-F02-toolkit-setup/README.md), [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `infrastructure/register.mjs and tools/readiness.mjs`. Preserve equivalent working modules in the checkout.
- Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F01` from the repository root. Check `npm run cases -- D00-F01` before changing the product. A local projection driver is included. It tests a small deterministic decision only. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
