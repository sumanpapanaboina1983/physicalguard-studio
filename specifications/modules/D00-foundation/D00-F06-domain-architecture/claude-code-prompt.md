# Work on D00-F06 only · CoreFacade

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F06-domain-architecture/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F03. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F06` and `npm run test:feature -- D00-F06`. Run `npm run schemas -- D00-F06` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Define typed ports for clock, store, policy, simulator and verification. Route the same fixture through a headless adapter and UI service. Inspect `packages/core/src and packages/contracts/src`. Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src. Add a failing test for this case before changing the implementation. Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. 

Use the provided conformance runner. Connect `tests/drivers/D00-F06.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F06.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Replay a saved fixture from a clean process without network.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F006-01 through AC-F006-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
