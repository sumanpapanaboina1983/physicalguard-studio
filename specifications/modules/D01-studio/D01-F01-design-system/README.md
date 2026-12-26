# D01-F01 · Design system

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**D01 · F010 · P0 · Step 10 · Implementation unverified**

Studio operator · Held, eligible and approved remain distinct without color at 200% zoom.

## Begin here

[Original requirement brief](../D01-F01-design-system.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D00-F03](../../../modules/D00-foundation/D00-F03-project-scaffolding/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [D01-F02](../../../modules/D01-studio/D01-F02-application-shell/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `apps/studio/css/tokens.css and apps/studio/js/ui.js with apps/bridge for new integrations`. Preserve equivalent working modules in the checkout.
- S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- D01-F01` from the repository root. Check `npm run cases -- D01-F01` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
