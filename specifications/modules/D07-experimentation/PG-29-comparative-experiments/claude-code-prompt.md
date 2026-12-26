# Work on PG-29 only · RemediationMatrix

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-29-comparative-experiments/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-16, PG-10.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-29` and `npm run test:feature -- PG-29`. Run `npm run schemas -- PG-29` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Compare baseline, changed configuration and two controls with matched seeds, test counts, elapsed time, productivity, compliance and uncertainty. Inspect `packages/experiments/src/RemediationMatrix.ts`. S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings. Add a failing test for this case before changing the implementation. Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. 

Use the provided conformance runner. Connect `tests/drivers/PG-29.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-29.test.mjs`. Proposed Playwright file `tests/browser/PG-29.spec.mjs`. After creating it run `npm run test:e2e -- PG-29.spec.mjs --project=chromium` and repeat in additional browsers once configured. Recompute the feasible set directly from mandatory constraints and inspect exclusions.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F062-01 through AC-F062-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
