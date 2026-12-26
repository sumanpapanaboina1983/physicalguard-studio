# Work on PG-03.2 only · ProbeExtractor

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D03-machine-intelligence/PG-03.2-capability-observation/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-03.1, PG-24. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-03.2` and `npm run test:feature -- PG-03.2`. Run `npm run schemas -- PG-03.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Extract witnessed effects from bounded traces, store event offsets and scope, link to replay and preserve conflicting observations. Inspect `packages/machines/src/ProbeExtractor.ts`. S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state. Add a failing test for this case before changing the implementation. Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. 

Use the provided conformance runner. Connect `tests/drivers/PG-03.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-03.2.test.mjs`. Proposed Playwright file `tests/browser/PG-03.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-03.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Independently step through observed latch transitions on the trace.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F031-01 through AC-F031-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
