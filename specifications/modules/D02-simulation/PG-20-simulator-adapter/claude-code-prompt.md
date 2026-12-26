# Work on PG-20 only · SimulatorPort

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Try Workspace → Engineering checks → Run physics check. The 1D slider is independent of the synthetic Lab. See tests/unit/evaluation.test.ts and tests/browser/studio.spec.mjs.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-20-simulator-adapter/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. Use simulation-lifecycle.md as the detailed execution protocol.

Verify upstream code for D00-F06. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-20` and `npm run test:feature -- PG-20`. Run `npm run schemas -- PG-20` as well. Preserve observed failures. A missing driver means blocked.

Start with the existing MuJoCo slider worker. Add a controllable lifecycle, recorded observations, failure recovery and a pick, latch and deny feasibility scene. Preserve the 20 ms output clock and existing cases. Inspect `packages/simulation/src/index.ts, adapters/simulation/src/index.ts and apps/bridge/worker.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners. 

Use the provided conformance runner. Keep `tests/drivers/PG-20.mjs` connected to the actual adapter. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-20.test.mjs`. Proposed Playwright file `tests/browser/PG-20.spec.mjs`. After creating it run `npm run test:e2e -- PG-20.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare worker event streams, peak memory and asset loading on Amplify preview.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F018-01 through AC-F018-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
