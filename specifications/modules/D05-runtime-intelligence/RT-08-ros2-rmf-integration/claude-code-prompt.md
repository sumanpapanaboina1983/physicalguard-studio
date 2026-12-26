# Work on RT-08 only · RecordedFleetBridge

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D05-runtime-intelligence/RT-08-ros2-rmf-integration/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for RT-01. Run `npm run verify`, `npm run test:known`, `npm run cases -- RT-08` and `npm run test:feature -- RT-08`. Run `npm run schemas -- RT-08` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Read a scoped recorded ROS 2 or RMF sample offline, map coordinates, source clocks and IDs, document supported fields. Inspect `packages/runtime/src/RecordedFleetBridge.ts`. Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell. Add a failing test for this case before changing the implementation. Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. 

Use the provided conformance runner. Connect `tests/drivers/RT-08.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/RT-08.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Replay the same recording through a reference transform and compare poses.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F048-01 through AC-F048-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
