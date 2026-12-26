# D01-F06 · Assurance graph visualization

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**D01 · F015 · P0 · Step 39 · Implementation unverified**

Studio operator · Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs.

## Begin here

[Original requirement brief](../D01-F06-assurance-graph-visualization.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md), [PG-06.1](../../../modules/D06-assurance-intelligence/PG-06.1-change-impact-analysis/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/studio/js/views-trust.js with apps/bridge for new integrations`. Preserve equivalent working modules in the checkout.
- S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D01-F06` from the repository root. Check `npm run cases -- D01-F06` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
