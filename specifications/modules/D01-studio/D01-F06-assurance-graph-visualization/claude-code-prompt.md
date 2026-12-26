# Work on D01-F06 only · GraphInspector

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

Read CLAUDE.md and `specifications/modules/D01-studio/D01-F06-assurance-graph-visualization/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D01-F02, PG-06.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- D01-F06` and `npm run test:feature -- D01-F06`. Run `npm run schemas -- D01-F06` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Extend layered layout with fit, pan, zoom, keyboard list, cause inspector and next validation action. Inspect `apps/studio/js/views-trust.js with apps/bridge for new integrations`. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Add a failing test for this case before changing the implementation. Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact. 

Use the provided conformance runner. Connect `tests/drivers/D01-F06.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/D01-F06.test.mjs`. Proposed Playwright file `tests/browser/D01-F06.spec.mjs`. After creating it run `npm run test:e2e -- D01-F06.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare keyboard traversal to the versioned edge list.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F015-01 through AC-F015-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
