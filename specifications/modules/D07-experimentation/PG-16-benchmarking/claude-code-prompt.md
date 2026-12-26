# Work on PG-16 only · BenchmarkHarness

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-16-benchmarking/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-08.4, PG-10.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-16` and `npm run test:feature -- PG-16`. Run `npm run schemas -- PG-16` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Enumerate full suite independently, compare critical recall, reuse accuracy, gate agreement, execution count and repeated wall time. Inspect `packages/experiments/src/compare.mjs and a separate BenchmarkHarness caller`. S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Add a failing test for this case before changing the implementation. Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. 

Use the provided conformance runner. Connect `tests/drivers/PG-16.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-16.test.mjs`. Proposed Playwright file `tests/browser/PG-16.spec.mjs`. After creating it run `npm run test:e2e -- PG-16.spec.mjs --project=chromium` and repeat in additional browsers once configured. Recalculate set differences and timing medians from raw exports without selector logic.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F060-01 through AC-F060-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
