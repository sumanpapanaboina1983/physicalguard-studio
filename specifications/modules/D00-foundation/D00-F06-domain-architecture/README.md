# D00-F06 · Domain architecture

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F006 · P0 · Step 5 · Implementation unverified**

Delivery engineer · Pinned input produces identical reason codes in Node and the browser adapter.

## Begin here

[Original requirement brief](../D00-F06-domain-architecture.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md), [PG-20](../../../modules/D02-simulation/PG-20-simulator-adapter/README.md), [PG-04.2](../../../modules/D04-operational-governance/PG-04.2-policy-engine/README.md), [PG-05.1](../../../modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/core/src and packages/contracts/src`. Preserve equivalent working modules in the checkout.
- Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F06` from the repository root. Check `npm run cases -- D00-F06` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
