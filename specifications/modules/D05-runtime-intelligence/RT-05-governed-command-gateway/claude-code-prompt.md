# Work on RT-05 only · CommandGateway

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-05-governed-command-gateway/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-04, PG-23.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-05` and `npm run test:feature -- RT-05`. Run `npm run schemas -- RT-05` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Resolve active review, check current policy, bind an idempotency key, forward at most once to virtual adapter and correlate acknowledgment. Inspect `packages/runtime/src/CommandGateway.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. 

Use the provided conformance runner. Connect `tests/drivers/RT-05.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-05.test.mjs`. Proposed Playwright file `tests/browser/RT-05.spec.mjs`. After creating it run `npm run test:e2e -- RT-05.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare transport spy and observed robot motion with the command log.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F045-01 through AC-F045-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
