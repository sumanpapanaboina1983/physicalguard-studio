# D09-F06 · Ai evaluation provenance

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**D09 · F075 · P1 · Step 76 · Implementation unverified**

Assisted engineer · A recorded response remains visibly replay even with the same model ID.

## Begin here

[Original requirement brief](../D09-F06-ai-evaluation-provenance.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F09](../../../modules/D00-foundation/D00-F09-cost-monitoring/README.md), [D00-F07](../../../modules/D00-foundation/D00-F07-security-configuration/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-13.1](../../../modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md), [PG-27](../../../modules/D09-ai-intelligence/PG-27-ai-mission-planner/README.md), [PG-28](../../../modules/D09-ai-intelligence/PG-28-learned-controller/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/advisory/src/ModelRunRegister.ts`. Preserve equivalent working modules in the checkout.
- S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D09-F06` from the repository root. Check `npm run cases -- D09-F06` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
