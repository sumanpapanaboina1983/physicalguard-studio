# Work on RT-02 only · RouteMonitor

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-02-behavior-monitoring/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-01. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-02` and `npm run test:feature -- RT-02`. Run `npm run schemas -- RT-02` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Compute shortest point-to-segment distance with clamped endpoints and record expected versus actual positions. Inspect `packages/runtime/src/RouteMonitor.ts`. S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment. Add a failing test for this case before changing the implementation. Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. 

Use the provided conformance runner. Connect `tests/drivers/RT-02.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-02.test.mjs`. Proposed Playwright file `tests/browser/RT-02.spec.mjs`. After creating it run `npm run test:e2e -- RT-02.spec.mjs --project=chromium` and repeat in additional browsers once configured. Use hand-computed line, bend, endpoint and degenerate examples.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F042-01 through AC-F042-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
