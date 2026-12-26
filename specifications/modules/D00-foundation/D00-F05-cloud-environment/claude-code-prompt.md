# Work on D00-F05 only · PreviewDeployment

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F05-cloud-environment/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F03, D00-F09, D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F05` and `npm run test:feature -- D00-F05`. Run `npm run schemas -- D00-F05` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Use the Amplify skill on a deployable app root, test static assets, trusted write, isolated read, migrations and rollback before selecting hosting pattern. Inspect `infrastructure/aws and tools/build.mjs`. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Add a failing test for this case before changing the implementation. Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. 

Use the provided conformance runner. Connect `tests/drivers/D00-F05.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F05.test.mjs`. Proposed Playwright file `tests/browser/D00-F05.spec.mjs`. After creating it run `npm run test:e2e -- D00-F05.spec.mjs --project=chromium` and repeat in additional browsers once configured. Reopen from another network and compare returned build ID with deployment logs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F005-01 through AC-F005-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
