# Work on PG-18.4 only · EntryChecklist

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-18.4-hackathon-submission/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-18.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-18.4` and `npm run test:feature -- PG-18.4`. Run `npm run schemas -- PG-18.4` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Recheck live form, approved license, video disclosures, dated costs and article links. Prepare submission for owner and store confirmation after submission. Inspect `tools/readiness.mjs and specifications/hackathon`. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Add a failing test for this case before changing the implementation. Run the three simultaneous boundary failures of 499 words, 180 seconds and two tags. Repair one at a time and verify the remaining blockers persist. 

Use the provided conformance runner. Connect `tests/drivers/PG-18.4.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-18.4.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Independently time the recording, count article words and verify receipt after owner submission.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F083-01 through AC-F083-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
