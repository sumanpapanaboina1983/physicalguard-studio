# Work on PG-21 only · ControllerRegistry

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-21-robot-controllers/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-07, PG-02.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-21` and `npm run test:feature -- PG-21`. Run `npm run schemas -- PG-21` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Register versioned v1 and v2 adapters, common action vocabulary, observation bounds and controller provenance. Add coordinated arm/base attempt for v2. Inspect `packages/simulation/src/ControllerRegistry.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. 

Use the provided conformance runner. Connect `tests/drivers/PG-21.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-21.test.mjs`. Proposed Playwright file `tests/browser/PG-21.spec.mjs`. After creating it run `npm run test:e2e -- PG-21.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare proposals to declared action schema without reading final controller success.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F020-01 through AC-F020-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
