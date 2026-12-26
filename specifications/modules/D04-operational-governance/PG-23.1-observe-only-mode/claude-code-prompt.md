# Work on PG-23.1 only · ObservationInterceptor

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D04-operational-governance/PG-23.1-observe-only-mode/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-04.2, PG-24. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-23.1` and `npm run test:feature -- PG-23.1`. Run `npm run schemas -- PG-23.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Verify isolated virtual context first, log decision and permit a bounded simulated attempt for discovery only. Inspect `packages/policy/src/ObservationInterceptor.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. 

Use the provided conformance runner. Connect `tests/drivers/PG-23.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-23.1.test.mjs`. Proposed Playwright file `tests/browser/PG-23.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-23.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Read proposed, evaluated and executed sequences and inspect gate eligibility.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F038-01 through AC-F038-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
