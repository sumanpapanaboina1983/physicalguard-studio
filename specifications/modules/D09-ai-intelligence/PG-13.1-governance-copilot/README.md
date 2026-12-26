# PG-13.1 · Governance copilot

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**D09 · F070 · P1 · Step 77 · Implementation unverified**

Assisted engineer · Why held returns the missing mandatory evidence and exact relevant record links.

## Begin here

[Original requirement brief](../PG-13.1-governance-copilot.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-10.1](../../../modules/D08-evidence-authorization/PG-10.1-release-gate/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-13.2](../../../modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md), [PG-13.3](../../../modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/advisory/src/GroundedAnswer.ts`. Preserve equivalent working modules in the checkout.
- S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-13.1` from the repository root. Check `npm run cases -- PG-13.1` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
