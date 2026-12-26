# Work on PG-17.2 only · IsolationSuite

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-17.2-security-verification/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F07, PG-11.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-17.2` and `npm run test:feature -- PG-17.2`. Run `npm run schemas -- PG-17.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Use owned local test identities, verify protected reads and writes, stale reviewer conflicts, rejected client verdicts and sanitized errors. Inspect `tests/security`. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Add a failing test for this case before changing the implementation. Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. 

Use the provided conformance runner. Connect `tests/drivers/PG-17.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-17.2.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Check direct scoped store counts and redacted access logs after attempted writes.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F077-01 through AC-F077-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
