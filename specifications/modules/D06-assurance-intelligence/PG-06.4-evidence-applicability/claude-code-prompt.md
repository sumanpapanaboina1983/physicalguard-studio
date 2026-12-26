# Work on PG-06.4 only · ApplicabilityChecker

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D06-assurance-intelligence/PG-06.4-evidence-applicability/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-05.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-06.4` and `npm run test:feature -- PG-06.4`. Run `npm run schemas -- PG-06.4` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Compare exact environment, policy, control, predicate, method and required component versions. Allow only declared proven irrelevant differences. Inspect `packages/assurance/src/ApplicabilityChecker.ts`. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Add a failing test for this case before changing the implementation. Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. 

Use the provided conformance runner. Connect `tests/drivers/PG-06.4.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-06.4.test.mjs`. Proposed Playwright file `tests/browser/PG-06.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-06.4.spec.mjs --project=chromium` and repeat in additional browsers once configured. Hand-label a cross-product of same, changed, missing and expired dimensions.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F055-01 through AC-F055-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
