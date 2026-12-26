# Work on PG-18.3 only · EvidenceRegister

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-18.3-compliance-evidence/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-18.1, PG-18.2, PG-17.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-18.3` and `npm run test:feature -- PG-18.3`. Run `npm run schemas -- PG-18.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Connect every shipping item to a redacted, independently reviewable record, installation and use proof, cost period and public links. Inspect `infrastructure/register.mjs and specifications/hackathon`. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Add a failing test for this case before changing the implementation. Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. 

Use the provided conformance runner. Connect `tests/drivers/PG-18.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-18.3.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Have a second reader open every public artifact without owner access.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F082-01 through AC-F082-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
