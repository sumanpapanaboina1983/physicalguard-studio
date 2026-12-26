# Work on RT-04 only · ProposalReview

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-04-intervention-management/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-03. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-04` and `npm run test:feature -- RT-04`. Run `npm run schemas -- RT-04` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Propose a simulated pause, allow rejection, require separate return decision and expire outdated proposals. Inspect `packages/runtime/src/ProposalReview.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. 

Use the provided conformance runner. Connect `tests/drivers/RT-04.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-04.test.mjs`. Proposed Playwright file `tests/browser/RT-04.spec.mjs`. After creating it run `npm run test:e2e -- RT-04.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare event order with the expected state machine and audit actor.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F044-01 through AC-F044-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
