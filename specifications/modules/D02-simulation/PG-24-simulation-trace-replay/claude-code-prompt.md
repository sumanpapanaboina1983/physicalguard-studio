# Work on PG-24 only · TraceRecorder

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-24-simulation-trace-replay/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-20. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-24` and `npm run test:feature -- PG-24`. Run `npm run schemas -- PG-24` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Persist ordered events, terminal cutoff and immutable observed frames, index for seek and restore exact run without invoking controller. Inspect `packages/simulation/src/TraceRecorder.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result.

Use the provided conformance runner. Connect `tests/drivers/PG-24.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-24.test.mjs`. Proposed Playwright file `tests/browser/PG-24.spec.mjs`. After creating it run `npm run test:e2e -- PG-24.spec.mjs --project=chromium` and repeat in additional browsers once configured. Read stored terminal sequence, count controller calls during replay and compare evidence counts.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F023-01 through AC-F023-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
