# Work on PG-13.2 only · IncidentExplainer

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

Read CLAUDE.md and `specifications/modules/D09-ai-intelligence/PG-13.2-incident-investigation/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-13.1, RT-06. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-13.2` and `npm run test:feature -- PG-13.2`. Run `npm run schemas -- PG-13.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Restrict narrative to events through the chosen time, distinguish causes from plausible hypotheses and show missing observations. Inspect `packages/advisory/src/IncidentExplainer.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. 

Use the provided conformance runner. Connect `tests/drivers/PG-13.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-13.2.test.mjs`. Proposed Playwright file `tests/browser/PG-13.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-13.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare answer timeline with the incident record at two cutoffs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F071-01 through AC-F071-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
