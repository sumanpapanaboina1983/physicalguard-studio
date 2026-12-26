# Work on PG-07 only · WarehouseModel

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D02-simulation/PG-07-virtual-warehouse/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-20. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-07` and `npm run test:feature -- PG-07`. Run `npm run schemas -- PG-07` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Place racks, charging, docks, staging and RS-1 with collision and contact state. Derive latch and cargo state from observed actions. Inspect `packages/simulation/src/WarehouseModel.ts`. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Add a failing test for this case before changing the implementation. Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. 

Use the provided conformance runner. Connect `tests/drivers/PG-07.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-07.test.mjs`. Proposed Playwright file `tests/browser/PG-07.spec.mjs`. After creating it run `npm run test:e2e -- PG-07.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare pose and contact log to a second geometric check independent of the renderer.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F019-01 through AC-F019-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
