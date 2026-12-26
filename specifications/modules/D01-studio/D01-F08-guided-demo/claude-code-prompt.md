# Work on D01-F08 only · JourneyController

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

Read CLAUDE.md and `specifications/modules/D01-studio/D01-F08-guided-demo/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F05, D01-F06, PG-11.3, PG-16, D01-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D01-F08` and `npm run test:feature -- D01-F08`. Run `npm run schemas -- D01-F08` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Drive named stages from real prerequisites, allow exploration and return, offer opt-in presenter controls over existing views. Inspect `apps/studio/js/views.js with apps/bridge for new integrations`. S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects. Add a failing test for this case before changing the implementation. Complete the journey by keyboard in a fresh context, repeat through free exploration and compare candidate, run and approval counts across both paths. 

Use the provided conformance runner. Connect `tests/drivers/D01-F08.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D01-F08.test.mjs`. Proposed Playwright file `tests/browser/D01-F08.spec.mjs`. After creating it run `npm run test:e2e -- D01-F08.spec.mjs --project=chromium` and repeat in additional browsers once configured. Observe a novice complete the journey without narration and compare audit entries.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F017-01 through AC-F017-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
