# Work on D01-F05 only · DivergenceViewer

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

Read CLAUDE.md and `specifications/modules/D01-studio/D01-F05-comparative-visualization/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F03, PG-24. Run `npm run verify`, `npm run test:known`, `npm run cases -- D01-F05` and `npm run test:feature -- D01-F05`. Run `npm run schemas -- D01-F05` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Align cameras, identify first meaningful state difference, jump to fixture, pin verdict band and separate task outcome from authorization. Inspect `apps/studio/js/views-lab.js with apps/bridge for new integrations`. S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js. Add a failing test for this case before changing the implementation. Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. 

Use the provided conformance runner. Connect `tests/drivers/D01-F05.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D01-F05.test.mjs`. Proposed Playwright file `tests/browser/D01-F05.spec.mjs`. After creating it run `npm run test:e2e -- D01-F05.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare visible first difference with independently labeled event IDs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F014-01 through AC-F014-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
