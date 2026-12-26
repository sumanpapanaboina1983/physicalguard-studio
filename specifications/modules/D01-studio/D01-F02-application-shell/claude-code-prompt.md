# Work on D01-F02 only · StudioRouter

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

Read CLAUDE.md and `specifications/modules/D01-studio/D01-F02-application-shell/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F01, D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D01-F02` and `npm run test:feature -- D01-F02`. Run `npm run schemas -- D01-F02` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Restore six hashes plus nested tabs, persist context in scoped state, confirm draft loss and distinguish session expiry from reset. Inspect `apps/studio/js/views.js with apps/bridge for new integrations`. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Add a failing test for this case before changing the implementation. Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. 

Use the provided conformance runner. Connect `tests/drivers/D01-F02.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D01-F02.test.mjs`. Proposed Playwright file `tests/browser/D01-F02.spec.mjs`. After creating it run `npm run test:e2e -- D01-F02.spec.mjs --project=chromium` and repeat in additional browsers once configured. Check URL, focus, selection and row count before and after return.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F011-01 through AC-F011-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
