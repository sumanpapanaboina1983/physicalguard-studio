# Work on PG-11.3 only · ValidityResolver

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-11.3-expiry-revocation/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-11.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-11.3` and `npm run test:feature -- PG-11.3`. Run `npm run schemas -- PG-11.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Resolve current control, policy, expiry and revocation facts on access. Append reasoned revoke events and link fresh review. Inspect `packages/authorization/src/ValidityResolver.ts`. S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct. Add a failing test for this case before changing the implementation. Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone.

Use the provided conformance runner. Connect `tests/drivers/PG-11.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-11.3.test.mjs`. Proposed Playwright file `tests/browser/PG-11.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-11.3.spec.mjs --project=chromium` and repeat in additional browsers once configured. Advance an independent test clock and compare historical record with use-time answers.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F068-01 through AC-F068-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
