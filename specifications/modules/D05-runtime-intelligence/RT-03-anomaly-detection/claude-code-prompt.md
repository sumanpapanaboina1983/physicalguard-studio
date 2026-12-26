# Work on RT-03 only · DeviationDetector

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-03-anomaly-detection/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-02. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-03` and `npm run test:feature -- RT-03`. Run `npm run schemas -- RT-03` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Use strict greater-than 1.5 m in the demo, open once per continuous episode, retain timestamp, rule version and measured offset. Inspect `packages/runtime/src/DeviationDetector.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. 

Use the provided conformance runner. Connect `tests/drivers/RT-03.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-03.test.mjs`. Proposed Playwright file `tests/browser/RT-03.spec.mjs`. After creating it run `npm run test:e2e -- RT-03.spec.mjs --project=chromium` and repeat in additional browsers once configured. Check the first threshold crossing against an independent sample table.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F043-01 through AC-F043-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
