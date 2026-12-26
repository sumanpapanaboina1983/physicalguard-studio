# D00-F07 · Security configuration

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**D00 · F007 · P0 · Step 6 · Implementation unverified**

Delivery engineer · Visitors A and B can mutate separate candidates and reset only their own.

## Begin here

[Original requirement brief](../D00-F07-security-configuration.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F04](../../../modules/D00-foundation/D00-F04-local-environment/README.md), [D00-F06](../../../modules/D00-foundation/D00-F06-domain-architecture/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D00-F05](../../../modules/D00-foundation/D00-F05-cloud-environment/README.md), [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md), [PG-02.1](../../../modules/D03-machine-intelligence/PG-02.1-machine-registry/README.md), [PG-04.1](../../../modules/D04-operational-governance/PG-04.1-policy-studio/README.md), [PG-09.1](../../../modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md), [D08-F07](../../../modules/D08-evidence-authorization/D08-F07-audit-history/README.md), [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-17.2](../../../modules/D10-product-assurance/PG-17.2-security-verification/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/api/src/server.ts and adapters/persistence/src`. Preserve equivalent working modules in the checkout.
- S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D00-F07` from the repository root. Check `npm run cases -- D00-F07` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.

[Local and preview runbook](../../../../infrastructure/README.md) · [Rules](../../../hackathon/official-rules-reference.md) · [Evidence tracker](../../../hackathon/compliance-checklist.md)
