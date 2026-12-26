# Work on PG-09.1 only · EvidenceRepository

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

Read CLAUDE.md and `specifications/modules/D08-evidence-authorization/PG-09.1-evidence-ledger/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-08.3, D00-F07. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-09.1` and `npm run test:feature -- PG-09.1`. Run `npm run schemas -- PG-09.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Persist immutable trace digest, input versions, producer, trust class, original outcome and observation time. Index by session, machine and run. Inspect `packages/authorization/src/EvidenceRepository.ts`. S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence. Add a failing test for this case before changing the implementation. Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. 

Use the provided conformance runner. Connect `tests/drivers/PG-09.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-09.1.test.mjs`. Proposed Playwright file `tests/browser/PG-09.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-09.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Rebuild the evidence list from raw trace receipts and compare IDs and original results.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F063-01 through AC-F063-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
