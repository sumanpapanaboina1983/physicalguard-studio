# Work on D00-F07 only · SessionGuard

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F07-security-configuration/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F04, D00-F06. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F07` and `npm run test:feature -- D00-F07`. Run `npm run schemas -- D00-F07` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Issue opaque session tokens on trusted server, bind actor and scope, enforce expiry, origin and operation permissions before every read or write. Inspect `apps/api/src/server.ts and adapters/persistence/src`. S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel. Add a failing test for this case before changing the implementation. Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. 

Use the provided conformance runner. Connect `tests/drivers/D00-F07.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F07.test.mjs`. Proposed Playwright file `tests/browser/D00-F07.spec.mjs`. After creating it run `npm run test:e2e -- D00-F07.spec.mjs --project=chromium` and repeat in additional browsers once configured. Inspect scoped store and audit after two concurrent browser sessions.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F007-01 through AC-F007-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
