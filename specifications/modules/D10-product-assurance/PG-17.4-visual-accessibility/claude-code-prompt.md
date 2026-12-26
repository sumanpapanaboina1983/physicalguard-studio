# Work on PG-17.4 only · VisualSuite

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-17.4-visual-accessibility/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F08, D01-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-17.4` and `npm run test:feature -- PG-17.4`. Run `npm run schemas -- PG-17.4` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Exercise keyboard and reduced motion, deterministic plan and 3D captures, compare against owner-reviewed references, log contrast and responsive defects. Inspect `tests/visual and tests/accessibility`. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Add a failing test for this case before changing the implementation. Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. 

Use the provided conformance runner. Connect `tests/drivers/PG-17.4.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-17.4.test.mjs`. Proposed Playwright file `tests/browser/PG-17.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-17.4.spec.mjs --project=chromium` and repeat in additional browsers once configured. Review each viewport and keyboard video manually with baseline IDs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F079-01 through AC-F079-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
