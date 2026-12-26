# D01-F05 · Comparative visualization

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**D01 · F014 · P0 · Step 17 · Implementation unverified**

Studio operator · At 1280×800 the latch difference and policy verdict are readable above the fold.

## Begin here

[Original requirement brief](../D01-F05-comparative-visualization.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D01-F03](../../../modules/D01-studio/D01-F03-simulation-workspace/README.md), [PG-24](../../../modules/D02-simulation/PG-24-simulation-trace-replay/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/studio/js/views-lab.js with apps/bridge for new integrations`. Preserve equivalent working modules in the checkout.
- S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D01-F05` from the repository root. Check `npm run cases -- D01-F05` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
