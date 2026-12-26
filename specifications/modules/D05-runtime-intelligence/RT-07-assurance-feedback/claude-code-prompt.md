# Work on RT-07 only · IncidentImpact

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-07-assurance-feedback/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-06, PG-09.2, PG-06.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-07` and `npm run test:feature -- RT-07`. Run `npm run schemas -- RT-07` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Mark affected route evidence under review and link to v1 route check. Only clear on a matching later valid completed pass. Inspect `packages/runtime/src/IncidentImpact.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. 

Use the provided conformance runner. Connect `tests/drivers/RT-07.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-07.test.mjs`. Proposed Playwright file `tests/browser/RT-07.spec.mjs`. After creating it run `npm run test:e2e -- RT-07.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare claim status with independent evidence times and scope tuple.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F047-01 through AC-F047-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
