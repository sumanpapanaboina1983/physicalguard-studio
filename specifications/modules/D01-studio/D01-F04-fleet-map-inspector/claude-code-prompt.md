# Work on D01-F04 only · FleetInspector

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

Read CLAUDE.md and `specifications/modules/D01-studio/D01-F04-fleet-map-inspector/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F03, PG-07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D01-F04` and `npm run test:feature -- D01-F04`. Run `npm run schemas -- D01-F04` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Connect accessible robot list and map selection, heading, paths, follow, zoom, filter and timeline focus. Inspect `apps/studio/js/views.js with apps/bridge for new integrations`. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Add a failing test for this case before changing the implementation. Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. 

Use the provided conformance runner. Connect `tests/drivers/D01-F04.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D01-F04.test.mjs`. Proposed Playwright file `tests/browser/D01-F04.spec.mjs`. After creating it run `npm run test:e2e -- D01-F04.spec.mjs --project=chromium` and repeat in additional browsers once configured. Read selected pose and timestamp against a separate per-robot trace.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F013-01 through AC-F013-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
