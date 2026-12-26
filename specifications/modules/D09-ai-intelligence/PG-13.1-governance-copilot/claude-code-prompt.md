# Work on PG-13.1 only · GroundedAnswer

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

Read CLAUDE.md and `specifications/modules/D09-ai-intelligence/PG-13.1-governance-copilot/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D09-F06, PG-10.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-13.1` and `npm run test:feature -- PG-13.1`. Run `npm run schemas -- PG-13.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Resolve allowed records, request structured explanation, validate referenced IDs, render navigable citations or abstain. Inspect `packages/advisory/src/GroundedAnswer.ts`. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Add a failing test for this case before changing the implementation. Substitute EV-999 for a valid citation and then request another workspace. Compare authorization fingerprint and inspect the drawer for leaked content. 

Use the provided conformance runner. Connect `tests/drivers/PG-13.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-13.1.test.mjs`. Proposed Playwright file `tests/browser/PG-13.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-13.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Review each assertion against a frozen record bundle and an independent answer key.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F070-01 through AC-F070-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
