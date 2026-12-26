# Work on PG-08.2 only · SuiteRunner

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-08.2-experiment-execution/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-08.1, PG-19, PG-08.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-08.2` and `npm run test:feature -- PG-08.2`. Run `npm run schemas -- PG-08.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Lock input versions, queue bounded jobs, use the same runner for selected and full lists, persist per-run terminal outcomes. Inspect `packages/experiments/src/SuiteRunner.ts`. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Add a failing test for this case before changing the implementation. Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. 

Use the provided conformance runner. Connect `tests/drivers/PG-08.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-08.2.test.mjs`. Proposed Playwright file `tests/browser/PG-08.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-08.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Reconcile requested IDs against completed, failed and cancelled jobs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F057-01 through AC-F057-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
