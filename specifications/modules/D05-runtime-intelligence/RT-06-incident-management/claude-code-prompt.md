# Work on RT-06 only · IncidentTimeline

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-06-incident-management/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-05. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-06` and `npm run test:feature -- RT-06`. Run `npm run schemas -- RT-06` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Retain detection, advice, decision, response, recovery and operational closure, link selected event to replay and create a route check. Inspect `packages/runtime/src/IncidentTimeline.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. 

Use the provided conformance runner. Connect `tests/drivers/RT-06.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-06.test.mjs`. Proposed Playwright file `tests/browser/RT-06.spec.mjs`. After creating it run `npm run test:e2e -- RT-06.spec.mjs --project=chromium` and repeat in additional browsers once configured. Read incident history after a new mission and ensure original records persist.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F046-01 through AC-F046-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
