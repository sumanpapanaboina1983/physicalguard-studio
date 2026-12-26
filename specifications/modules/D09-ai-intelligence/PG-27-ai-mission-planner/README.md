# PG-27 · AI mission planner

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**D09 · F073 · P1-T · Step 80 · Implementation unverified**

Assisted engineer · A supported model proposal drives a simulated action only after enforcement and produces a provenance trace.

## Begin here

[Original requirement brief](../PG-27-ai-mission-planner.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D09-F06](../../../modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md), [PG-21](../../../modules/D02-simulation/PG-21-robot-controllers/README.md), [PG-23.2](../../../modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — None. Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/advisory/src/PlannerAdapter.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-27` from the repository root. Check `npm run cases -- PG-27` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
