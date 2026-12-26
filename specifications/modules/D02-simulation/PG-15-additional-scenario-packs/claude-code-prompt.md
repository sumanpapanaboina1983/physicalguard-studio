# Work on PG-15 only · PackLoader

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-15-additional-scenario-packs/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-08.1, PG-22. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-15` and `npm run test:feature -- PG-15`. Run `npm run schemas -- PG-15` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Add an inspection-site variant through the same scenario schema and map its tasks to existing primitives. Inspect `packages/simulation/src/PackLoader.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. 

Use the provided conformance runner. Connect `tests/drivers/PG-15.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-15.test.mjs`. Proposed Playwright file `tests/browser/PG-15.spec.mjs`. After creating it run `npm run test:e2e -- PG-15.spec.mjs --project=chromium` and repeat in additional browsers once configured. Run the original warehouse golden case before and after pack import.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F025-01 through AC-F025-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
