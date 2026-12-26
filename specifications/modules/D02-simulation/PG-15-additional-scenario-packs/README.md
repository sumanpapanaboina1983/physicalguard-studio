# PG-15 · Additional scenario packs

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**D02 · F025 · P1 · Step 72 · Implementation unverified**

Robotics engineer · Selecting the new pack exposes its separate assumptions and coverage.

## Begin here

[Original requirement brief](../PG-15-additional-scenario-packs.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [PG-08.1](../../../modules/D07-experimentation/PG-08.1-scenario-registry/README.md), [PG-22](../../../modules/D02-simulation/PG-22-mission-environment-editor/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — None. Integrate at the boundary. Do not implement the next feature here.
- Primary target — `packages/simulation/src/PackLoader.ts`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-15` from the repository root. Check `npm run cases -- PG-15` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
