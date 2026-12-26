# Work on D09-F06 only · ModelRunRegister

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

Read CLAUDE.md and `specifications/modules/D09-ai-intelligence/D09-F06-ai-evaluation-provenance/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F09, D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D09-F06` and `npm run test:feature -- D09-F06`. Run `npm run schemas -- D09-F06` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Store redacted input references, response digest, timing, budgets, validation result and actual provider or replay source. Inspect `packages/advisory/src/ModelRunRegister.ts`. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Add a failing test for this case before changing the implementation. Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. 

Use the provided conformance runner. Connect `tests/drivers/D09-F06.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D09-F06.test.mjs`. Proposed Playwright file `tests/browser/D09-F06.spec.mjs`. After creating it run `npm run test:e2e -- D09-F06.spec.mjs --project=chromium` and repeat in additional browsers once configured. Reconcile recorded calls to metered counts and test for sensitive values in logs.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F075-01 through AC-F075-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
