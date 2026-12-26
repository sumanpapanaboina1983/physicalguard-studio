# Work on PG-04.1 only · RuleEditor

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D04-operational-governance/PG-04.1-policy-studio/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-04.1` and `npm run test:feature -- PG-04.1`. Run `npm run schemas -- PG-04.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Extend tester with a structured draft editor, explicit controls and assumptions, required context and conflict preview. Inspect `packages/policy/src/RuleEditor.ts`. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Add a failing test for this case before changing the implementation. Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. 

Use the provided conformance runner. Connect `tests/drivers/PG-04.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-04.1.test.mjs`. Proposed Playwright file `tests/browser/PG-04.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-04.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare persisted published version with the draft before and after cancel.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F035-01 through AC-F035-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
