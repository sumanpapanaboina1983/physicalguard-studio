# Work on RT-09 only · SimulatedPauseRule

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-09-automatic-intervention/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-07. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-09` and `npm run test:feature -- RT-09`. Run `npm run schemas -- RT-09` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Keep disabled by default. In an isolated demo allow only an explicitly preauthorized virtual pause, with expiry and full logging. Inspect `packages/runtime/src/SimulatedPauseRule.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. 

Use the provided conformance runner. Connect `tests/drivers/RT-09.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-09.test.mjs`. Proposed Playwright file `tests/browser/RT-09.spec.mjs`. After creating it run `npm run test:e2e -- RT-09.spec.mjs --project=chromium` and repeat in additional browsers once configured. Confirm zero external transports and no automatic recovery in negative cases.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F049-01 through AC-F049-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
