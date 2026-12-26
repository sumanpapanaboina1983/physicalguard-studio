# Work on PG-05.1 only · DependencyGraph

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D06-assurance-intelligence/PG-05.1-assurance-knowledge-graph/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for D00-F06. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-05.1` and `npm run test:feature -- PG-05.1`. Run `npm run schemas -- PG-05.1` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Model component, capability, assumption, claim, control, scenario, evidence and decision with directed scoped edges and reverse index. Inspect `packages/assurance/src/DependencyGraph.ts`. S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector. Add a failing test for this case before changing the implementation. Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. 

Use the provided conformance runner. Connect `tests/drivers/PG-05.1.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-05.1.test.mjs`. Proposed Playwright file `tests/browser/PG-05.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-05.1.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare forward and reverse reachability with a manually enumerated graph.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F050-01 through AC-F050-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
