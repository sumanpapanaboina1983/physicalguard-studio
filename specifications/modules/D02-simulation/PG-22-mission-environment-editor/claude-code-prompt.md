# Work on PG-22 only · SnapshotBuilder

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-22-mission-environment-editor/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-07, PG-02.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-22` and `npm run test:feature -- PG-22`. Run `npm run schemas -- PG-22` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Add constrained plan editing with keyboard coordinates, selectable mission, fixture profile, asset class, control mode and setup diff. Allow reversible demo clock changes. Inspect `packages/simulation/src/SnapshotBuilder.ts`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. 

Use the provided conformance runner. Connect `tests/drivers/PG-22.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-22.test.mjs`. Proposed Playwright file `tests/browser/PG-22.spec.mjs`. After creating it run `npm run test:e2e -- PG-22.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare serialized before and after states and both plan renderings.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F021-01 through AC-F021-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
