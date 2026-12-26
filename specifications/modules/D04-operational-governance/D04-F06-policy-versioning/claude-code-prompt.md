# Work on D04-F06 only · PolicyPublisher

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D04-operational-governance/D04-F06-policy-versioning/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-04.1, PG-04.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- D04-F06` and `npm run test:feature -- D04-F06`. Run `npm run schemas -- D04-F06` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Validate schema and conflicts, preview impacted decisions, append version, advance scoped head and publish invalidation event atomically. Inspect `packages/policy/src/PolicyPublisher.ts`. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Add a failing test for this case before changing the implementation. Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. 

Use the provided conformance runner. Connect `tests/drivers/D04-F06.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D04-F06.test.mjs`. Proposed Playwright file `tests/browser/D04-F06.spec.mjs`. After creating it run `npm run test:e2e -- D04-F06.spec.mjs --project=chromium` and repeat in additional browsers once configured. Inspect transaction event count and replay the prior version independently.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F040-01 through AC-F040-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
