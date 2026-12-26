# Work on PG-28 only · LearnedAdapter

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

Read CLAUDE.md and `specifications/modules/D09-ai-intelligence/PG-28-learned-controller/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D09-F06, PG-21, PG-23.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-28` and `npm run test:feature -- PG-28`. Run `npm run schemas -- PG-28` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Validate redistribution rights, pinned weights, input dimensions, normalization and supported action decoder. Run bounded browser inference through enforcement. Inspect `packages/advisory/src/LearnedAdapter.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. 

Use the provided conformance runner. Connect `tests/drivers/PG-28.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-28.test.mjs`. Proposed Playwright file `tests/browser/PG-28.spec.mjs`. After creating it run `npm run test:e2e -- PG-28.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare output to a trusted reference tensor and confirm no direct dispatch.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F074-01 through AC-F074-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
