# Work on D02-F07 only · WorkerBudget

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/D02-F07-resource-management/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-20. Run `npm run verify`, `npm run test:known`, `npm run cases -- D02-F07` and `npm run test:feature -- D02-F07`. Run `npm run schemas -- D02-F07` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Bound active worlds, elapsed time, event bytes and worker queue. Release leases in cleanup after completion, timeout and cancellation. Inspect `packages/simulation/src/WorkerBudget.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. 

Use the provided conformance runner. Connect `tests/drivers/D02-F07.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D02-F07.test.mjs`. Proposed Playwright file `tests/browser/D02-F07.spec.mjs`. After creating it run `npm run test:e2e -- D02-F07.spec.mjs --project=chromium` and repeat in additional browsers once configured. Measure live worker count and retained buffers after repeated resets.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F024-01 through AC-F024-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
