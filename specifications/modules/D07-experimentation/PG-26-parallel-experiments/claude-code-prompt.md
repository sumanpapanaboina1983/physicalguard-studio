# Work on PG-26 only · BranchPool

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-26-parallel-experiments/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-08.2, D02-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-26` and `npm run test:feature -- PG-26`. Run `npm run schemas -- PG-26` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Clone immutable inputs into independent worker leases, enforce per-session caps, clean resources and compare sequential versus concurrent outcomes. Inspect `packages/experiments/src/BranchPool.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. 

Use the provided conformance runner. Connect `tests/drivers/PG-26.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-26.test.mjs`. Proposed Playwright file `tests/browser/PG-26.spec.mjs`. After creating it run `npm run test:e2e -- PG-26.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare categorical outcomes and peak worker counts with serial control.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F061-01 through AC-F061-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
