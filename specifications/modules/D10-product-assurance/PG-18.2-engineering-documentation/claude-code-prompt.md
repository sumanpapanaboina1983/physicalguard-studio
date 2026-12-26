# Work on PG-18.2 only · ReproductionGuide

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-18.2-engineering-documentation/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F03. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-18.2` and `npm run test:feature -- PG-18.2`. Run `npm run schemas -- PG-18.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Document clean setup, schema examples, architecture, simulator limits, attribution, contribution and licensing decisions. Inspect `README.md and specifications/hackathon`. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Add a failing test for this case before changing the implementation. Disable all local profiles and try the documented offline path from a directory with spaces. Compare every required asset to the redistribution inventory. 

Use the provided conformance runner. Connect `tests/drivers/PG-18.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-18.2.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Run commands from an empty directory and reconcile third-party assets with notices.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F081-01 through AC-F081-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
