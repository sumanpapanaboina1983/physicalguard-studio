# Work on PG-18.1 only · ShipProbe

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-18.1-deployment-verification/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F05, PG-17.1, PG-17.2, PG-17.4. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-18.1` and `npm run test:feature -- PG-18.1`. Run `npm run schemas -- PG-18.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Verify public HTTPS from signed-out clean context, load assets, exercise core actions and record rollback target and checks during judging. Inspect `tests/deployment and infrastructure/aws`. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Add a failing test for this case before changing the implementation. Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. 

Use the provided conformance runner. Connect `tests/drivers/PG-18.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-18.1.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Repeat from an independent network and inspect application build stamp.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F080-01 through AC-F080-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
