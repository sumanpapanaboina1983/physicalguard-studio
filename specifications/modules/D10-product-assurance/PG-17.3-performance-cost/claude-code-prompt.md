# Work on PG-17.3 only · LoadReport

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

Read CLAUDE.md and `specifications/modules/D10-product-assurance/PG-17.3-performance-cost/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F09, D02-F07, PG-16. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-17.3` and `npm run test:feature -- PG-17.3`. Run `npm run schemas -- PG-17.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Measure cold and warm start, trace size, reset cleanup, benchmark timing and billed usage separately, capture limitations. Inspect `tests/performance`. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Add a failing test for this case before changing the implementation. For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. 

Use the provided conformance runner. Connect `tests/drivers/PG-17.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-17.3.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Recalculate medians and totals from retained samples and dated billing view.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F078-01 through AC-F078-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
