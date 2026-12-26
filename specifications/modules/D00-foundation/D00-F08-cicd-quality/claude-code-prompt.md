# Work on D00-F08 only · QualityPipeline

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

Read CLAUDE.md and `specifications/modules/D00-foundation/D00-F08-cicd-quality/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F03. Run `npm run verify`, `npm run test:known`, `npm run cases -- D00-F08` and `npm run test:feature -- D00-F08`. Run `npm run schemas -- D00-F08` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Separate dependency install, lint, typecheck, unit, contract, integration, browser and artifact retention steps. Set minimum workflow permissions. Inspect `.github/workflows/verify.yml and tools/check.mjs`. CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation. Add a failing test for this case before changing the implementation. Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. 

Use the provided conformance runner. Connect `tests/drivers/D00-F08.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D00-F08.test.mjs`. Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link. Inspect the CI exit code on a deliberately failing temporary branch.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F008-01 through AC-F008-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
