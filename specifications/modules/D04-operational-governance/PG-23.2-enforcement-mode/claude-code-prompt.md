# Work on PG-23.2 only · EnforcementBoundary

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D04-operational-governance/PG-23.2-enforcement-mode/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-23.1, D04-F06. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-23.2` and `npm run test:feature -- PG-23.2`. Run `npm run schemas -- PG-23.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Recheck effective version and scope per high-level action, suppress denied or unknown proposals, store replay-safe dispatch receipt. Inspect `packages/policy/src/EnforcementBoundary.ts`. S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run. Add a failing test for this case before changing the implementation. Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. 

Use the provided conformance runner. Connect `tests/drivers/PG-23.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-23.2.test.mjs`. Proposed Playwright file `tests/browser/PG-23.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-23.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare independent actuator spy count with proposals and post-step state.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F039-01 through AC-F039-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
