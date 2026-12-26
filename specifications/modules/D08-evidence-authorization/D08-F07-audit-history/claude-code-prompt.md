# Work on D08-F07 only · AuditJournal

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/D08-F07-audit-history/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- D08-F07` and `npm run test:feature -- D08-F07`. Run `npm run schemas -- D08-F07` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Append ordered scoped events alongside state changes, provide filtered cursor reads and links to original revisions. Redact sensitive details. Inspect `packages/authorization/src/AuditJournal.ts`. S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally. Add a failing test for this case before changing the implementation. Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. 

Use the provided conformance runner. Connect `tests/drivers/D08-F07.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D08-F07.test.mjs`. Proposed Playwright file `tests/browser/D08-F07.spec.mjs`. After creating it run `npm run test:e2e -- D08-F07.spec.mjs --project=chromium` and repeat in additional browsers once configured. Reconcile committed entity changes and audit sequence on separate reads.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F069-01 through AC-F069-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
