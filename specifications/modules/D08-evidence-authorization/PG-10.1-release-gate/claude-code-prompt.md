# Work on PG-10.1 only · ReleaseGate

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-10.1-release-gate/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-09.2, PG-06.3, PG-08.4, PG-23.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-10.1` and `npm run test:feature -- PG-10.1`. Run `npm run schemas -- PG-10.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Load canonical candidate, site, mission, policy, effective controls, required assumptions, invariants and evidence. Compute hold or eligibility with reasons and expiry. Inspect `packages/authorization/src/ReleaseGate.ts`. S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection. Add a failing test for this case before changing the implementation. Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. 

Use the provided conformance runner. Connect `tests/drivers/PG-10.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-10.1.test.mjs`. Proposed Playwright file `tests/browser/PG-10.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-10.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Independently remove each prerequisite and compare cold and incremental gate decisions.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F065-01 through AC-F065-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
