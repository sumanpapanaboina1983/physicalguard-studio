# Work on PG-13.3 only · RemediationDraft

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

Read CLAUDE.md and `specifications/modules/D09-ai-intelligence/PG-13.3-remediation-advisor/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-13.1, PG-08.4. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-13.3` and `npm run test:feature -- PG-13.3`. Run `npm run schemas -- PG-13.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Offer bounded policy or control changes and associated reruns, explain scope and require user confirmation to create a draft. Inspect `packages/advisory/src/RemediationDraft.ts`. S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory. Add a failing test for this case before changing the implementation. Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. 

Use the provided conformance runner. Connect `tests/drivers/PG-13.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-13.3.test.mjs`. Proposed Playwright file `tests/browser/PG-13.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-13.3.spec.mjs --project=chromium` and repeat in additional browsers once configured. Verify published policy digest and authorization rows stay unchanged after suggestion.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F072-01 through AC-F072-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
