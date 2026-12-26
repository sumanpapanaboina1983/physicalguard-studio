# Work on PG-08.4 only · TestSelector

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D07-experimentation/PG-08.4-targeted-regression/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-06.3, PG-08.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-08.4` and `npm run test:feature -- PG-08.4`. Run `npm run schemas -- PG-08.4` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Union affected scenarios with mandatory invariants, deduplicate and explain each inclusion and exclusion. Allow exploratory subsets without altering obligations. Inspect `packages/experiments/src/TestSelector.ts`. S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns. Add a failing test for this case before changing the implementation. Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. 

Use the provided conformance runner. Connect `tests/drivers/PG-08.4.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-08.4.test.mjs`. Proposed Playwright file `tests/browser/PG-08.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-08.4.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare selected IDs with independently labeled expected IDs and exhaustive results.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F059-01 through AC-F059-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
