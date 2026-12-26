# Work on PG-17.1 only · JourneySuite

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-17.1-integrated-testing/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F08, D01-F08, PG-11.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-17.1` and `npm run test:feature -- PG-17.1`. Run `npm run schemas -- PG-17.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Exercise real route transitions from launch through reassessment with isolated browser contexts and stored side effects. Inspect `tests/journeys and tests/integration`. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Add a failing test for this case before changing the implementation. Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. 

Use the provided conformance runner. Connect `tests/drivers/PG-17.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-17.1.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Re-run on a fresh checkout against independently fixed expected outcomes.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F076-01 through AC-F076-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
