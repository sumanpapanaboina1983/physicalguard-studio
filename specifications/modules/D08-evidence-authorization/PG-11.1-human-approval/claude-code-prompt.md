# Work on PG-11.1 only · ReviewTransaction

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-11.1-human-approval/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-10.1, D08-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-11.1` and `npm run test:feature -- PG-11.1`. Run `npm run schemas -- PG-11.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Check scoped reviewer, lock assessment head, re-evaluate inputs at current time and persist one decision plus audit in one transaction. Inspect `packages/authorization/src/ReviewTransaction.ts`. S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection. Add a failing test for this case before changing the implementation. Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. 

Use the provided conformance runner. Connect `tests/drivers/PG-11.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-11.1.test.mjs`. Proposed Playwright file `tests/browser/PG-11.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-11.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Race two writes on separate connections and independently count committed decisions.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F066-01 through AC-F066-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
