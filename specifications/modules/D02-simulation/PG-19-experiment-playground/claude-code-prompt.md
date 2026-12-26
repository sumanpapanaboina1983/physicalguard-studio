# Work on PG-19 only · ExperimentCoordinator

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-19-experiment-playground/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-21, PG-22, D02-F07, PG-23.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-19` and `npm run test:feature -- PG-19`. Run `npm run schemas -- PG-19` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Use the four presets and independent setup, freeze inputs on start, stream progress and permit pause, resume, cancel and repeat. Inspect `packages/simulation/src/ExperimentCoordinator.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. 

Use the provided conformance runner. Connect `tests/drivers/PG-19.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-19.test.mjs`. Proposed Playwright file `tests/browser/PG-19.spec.mjs`. After creating it run `npm run test:e2e -- PG-19.spec.mjs --project=chromium` and repeat in additional browsers once configured. Inspect both run snapshots and verify original evidence remains unchanged.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F022-01 through AC-F022-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
