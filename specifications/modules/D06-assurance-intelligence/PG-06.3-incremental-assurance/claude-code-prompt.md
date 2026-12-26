# Work on PG-06.3 only · IncrementalResolver

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D06-assurance-intelligence/PG-06.3-incremental-assurance/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-06.2. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-06.3` and `npm run test:feature -- PG-06.3`. Run `npm run schemas -- PG-06.3` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Recalculate affected nodes in dependency order, key reuse by scope and dependency versions, run mandatory invariants and abandon uncertain cache entries. Inspect `packages/assurance/src/IncrementalResolver.ts`. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Add a failing test for this case before changing the implementation. Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. 

Use the provided conformance runner. Connect `tests/drivers/PG-06.3.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-06.3.test.mjs`. Proposed Playwright file `tests/browser/PG-06.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-06.3.spec.mjs --project=chromium` and repeat in additional browsers once configured. Run independent cold traversal across permuted change sequences and compare decision reasons.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F054-01 through AC-F054-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
