# Work on PG-11.2 only · PassportExporter

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-11.2-assurance-passport/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-11.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-11.2` and `npm run test:feature -- PG-11.2`. Run `npm run schemas -- PG-11.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Generate immutable review snapshot on approval, render paper card and portable JSON, separate current status from as-issued proof. Inspect `packages/authorization/src/PassportExporter.ts`. S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct. Add a failing test for this case before changing the implementation. Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once.

Use the provided conformance runner. Connect `tests/drivers/PG-11.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-11.2.test.mjs`. Proposed Playwright file `tests/browser/PG-11.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-11.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare original and later as-issued JSON bytes, then query both site scopes.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F067-01 through AC-F067-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
