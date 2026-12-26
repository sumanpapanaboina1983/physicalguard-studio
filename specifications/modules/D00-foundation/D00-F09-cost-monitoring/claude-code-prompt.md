# Work on D00-F09 only · UsageBudget

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F09-cost-monitoring/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F01. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F09` and `npm run test:feature -- D00-F09`. Run `npm run schemas -- D00-F09` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Record service quotas, establish a dated bill baseline, gate optional calls with an atomic usage counter and configure alerts before first deploy. Inspect `infrastructure/aws and tests/performance`. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Add a failing test for this case before changing the implementation. Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. 

Use the provided conformance runner. Connect `tests/drivers/D00-F09.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F09.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Reconcile metered events with billing records, indicating lag and credits.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F009-01 through AC-F009-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
