# Work on D00-F04 only · LocalHarness

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F04-local-environment/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F03. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F04` and `npm run test:feature -- D00-F04`. Run `npm run schemas -- D00-F04` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Create sample environment file with dummy values, memory repository and repeatable local seed, then add disposable SQL integration profile. Inspect `apps/api/src/main.ts and infrastructure/local`. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Add a failing test for this case before changing the implementation. Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. 

Use the provided conformance runner. Connect `tests/drivers/D00-F04.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F04.test.mjs`. Proposed Playwright file `tests/browser/D00-F04.spec.mjs`. After creating it run `npm run test:e2e -- D00-F04.spec.mjs --project=chromium` and repeat in additional browsers once configured. Read both scopes directly after restart and compare with seed manifest.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F004-01 through AC-F004-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
