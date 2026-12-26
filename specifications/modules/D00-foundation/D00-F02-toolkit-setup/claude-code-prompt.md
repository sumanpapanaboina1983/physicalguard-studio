# Work on D00-F02 only · SkillEvidence

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F02-toolkit-setup/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F01. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F02` and `npm run test:feature -- D00-F02`. Run `npm run schemas -- D00-F02` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Verify CLI help, add the Amplify skill through the Toolkit, restart Claude Code, invoke it for a real project change and capture sanitized diff. Inspect `specifications/hackathon/toolkit-usage-evidence.md`. Delivery record · specifications/hackathon and evidence/hackathon-compliance. Use existing public landing links if applicable. No administrative screens. Add a failing test for this case before changing the implementation. Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. 

Use the provided conformance runner. Connect `tests/drivers/D00-F02.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F02.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Match the preserved invocation to the repository diff and installation transcript.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F002-01 through AC-F002-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
