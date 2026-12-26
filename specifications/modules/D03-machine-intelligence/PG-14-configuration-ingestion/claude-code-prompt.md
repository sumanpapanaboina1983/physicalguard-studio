# Work on PG-14 only · ChangeAdapter

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D03-machine-intelligence/PG-14-configuration-ingestion/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-02.4, PG-06.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-14` and `npm run test:feature -- PG-14`. Run `npm run schemas -- PG-14` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Normalize authenticated changes and local CLI manifests through one comparison use case, store source offsets and return machine-readable impact. Inspect `packages/machines/src/ChangeAdapter.ts`. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Add a failing test for this case before changing the implementation. Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. 

Use the provided conformance runner. Connect `tests/drivers/PG-14.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-14.test.mjs`. Proposed Playwright file `tests/browser/PG-14.spec.mjs`. After creating it run `npm run test:e2e -- PG-14.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F034-01 through AC-F034-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
