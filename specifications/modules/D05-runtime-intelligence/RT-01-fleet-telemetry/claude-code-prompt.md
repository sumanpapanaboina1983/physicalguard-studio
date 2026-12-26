# Work on RT-01 only · TelemetryReducer

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-01-fleet-telemetry/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-24, D01-F04. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-01` and `npm run test:feature -- RT-01`. Run `npm run schemas -- RT-01` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Normalize metres and simulation clock, partition by run and robot, deduplicate and expose gaps and source age. Inspect `packages/runtime/src/TelemetryReducer.ts`. S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated. Add a failing test for this case before changing the implementation. Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. 

Use the provided conformance runner. Connect `tests/drivers/RT-01.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-01.test.mjs`. Proposed Playwright file `tests/browser/RT-01.spec.mjs`. After creating it run `npm run test:e2e -- RT-01.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare reduced positions with per-robot source streams including duplicates.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F041-01 through AC-F041-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
