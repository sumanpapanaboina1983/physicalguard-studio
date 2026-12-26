# PG-17.4 · Visual accessibility

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

**D10 · F079 · P0 · Step 60 · Implementation unverified**

Independent reviewer · All key actions remain reachable at 390 and 1280 widths with readable result labels.

## Begin here

[Original requirement brief](../PG-17.4-visual-accessibility.md) · [Module](../module-specification.md) · [Claude Code prompt](claude-code-prompt.md)

- Requires [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md). Inspect actual behavior before relying on an upstream feature.
- Direct consumers — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Integrate at the boundary. Do not implement the next feature here.
- Primary target — `tests/visual and tests/accessibility`. Preserve equivalent working modules in the checkout.
- S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.

## Implementation order

1. [Scope, user story and decision](feature-specification.md)
2. [Components and state ownership](component-design.md) and [operation contract](interface-contracts.md)
3. [Implementation steps](implementation-plan.md) and [data model](data-models.md)
4. [Interface connection](frontend-integration.md) and [failure recovery](error-handling.md)
5. [Acceptance criteria](acceptance-criteria.md), [automation](automated-test-plan.md) and [browser review](browser-visual-test-plan.md)
6. [Performance](performance-benchmarks.md) and [independent verification](independent-verification.md)



Run `npm run feature -- PG-17.4` from the repository root. Check `npm run cases -- PG-17.4` before changing the product. The live driver is pending. The focused command must stay blocked until it can call real code. Read [test semantics](../../../acceptance/v2-conformance.md) before claiming acceptance.
