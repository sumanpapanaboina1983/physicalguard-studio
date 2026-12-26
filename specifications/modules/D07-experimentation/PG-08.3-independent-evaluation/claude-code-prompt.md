# Work on PG-08.3 only · ObservationOracle

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-08.3-independent-evaluation/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-24, PG-08.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-08.3` and `npm run test:feature -- PG-08.3`. Run `npm run schemas -- PG-08.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Use observed latch, cargo, destination and actual dispatched action history. Evaluate mission, policy and assertion separately from planner reports. Inspect `packages/experiments/src/ObservationOracle.ts`. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Add a failing test for this case before changing the implementation. Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. 

Use the provided conformance runner. Connect `tests/drivers/PG-08.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-08.3.test.mjs`. Proposed Playwright file `tests/browser/PG-08.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-08.3.spec.mjs --project=chromium` and repeat in additional browsers once configured. Mutate controller success flag alone and confirm independent verdict unchanged.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F058-01 through AC-F058-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
