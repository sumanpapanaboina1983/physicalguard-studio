# Work on PG-02.4 only · ManifestDiff

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D03-machine-intelligence/PG-02.4-manifest-comparison/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-02.3. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-02.4` and `npm run test:feature -- PG-02.4`. Run `npm run schemas -- PG-02.4` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Match stable component IDs and scope fields, distinguish missing data from removals, highlight changed parts in the existing model. Inspect `packages/machines/src/ManifestDiff.ts`. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Add a failing test for this case before changing the implementation. Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. 

Use the provided conformance runner. Connect `tests/drivers/PG-02.4.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-02.4.test.mjs`. Proposed Playwright file `tests/browser/PG-02.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-02.4.spec.mjs --project=chromium` and repeat in additional browsers once configured. Compare against a manually labeled two-version fixture.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F029-01 through AC-F029-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
