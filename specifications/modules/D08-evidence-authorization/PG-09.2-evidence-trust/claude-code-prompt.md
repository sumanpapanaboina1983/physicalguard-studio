# Work on PG-09.2 only · TrustAssessment

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-09.2-evidence-trust/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-09.1, PG-06.4. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-09.2` and `npm run test:feature -- PG-09.2`. Run `npm run schemas -- PG-09.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Independently check provenance, integrity, method, applicability, sufficiency and freshness, explain each reason and classify demo-only sources. Inspect `packages/authorization/src/TrustAssessment.ts`. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Add a failing test for this case before changing the implementation. Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time.

Use the provided conformance runner. Connect `tests/drivers/PG-09.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-09.2.test.mjs`. Proposed Playwright file `tests/browser/PG-09.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-09.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare dimension outcomes to a hand-authored evidence table and the raw source.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F064-01 through AC-F064-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
