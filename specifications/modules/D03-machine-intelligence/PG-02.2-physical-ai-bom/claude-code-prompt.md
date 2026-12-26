# Work on PG-02.2 only · ManifestCodec

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

Read CLAUDE.md and `specifications/modules/D03-machine-intelligence/PG-02.2-physical-ai-bom/README.md`. Load the original feature brief, linked implementation plan, contract, error handling and tests. 

Verify upstream code for PG-02.1. Run `npm run verify`, `npm run test:known`, `npm run cases -- PG-02.2` and `npm run test:feature -- PG-02.2`. Run `npm run schemas -- PG-02.2` as well. Preserve observed failures. A missing driver means blocked.

Build this behavior first. Normalize hardware, firmware, model, tools, software and sensors, validate references, canonicalize ordering and export portable JSON. Inspect `packages/machines/src/ManifestCodec.ts`. S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector. Add a failing test for this case before changing the implementation. Round-trip two manifests with reversed keys and equivalent components. Change only one version and require the digest to change. 

Use the provided conformance runner. Connect `tests/drivers/PG-02.2.mjs` to the actual component. Never import expected outputs in the driver. Add independent integration tests in `tests/integration/PG-02.2.test.mjs`. Proposed Playwright file `tests/browser/PG-02.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-02.2.spec.mjs --project=chromium` and repeat in additional browsers once configured. Independently validate the exported object and compare canonical components.

Respect existing UI and user edits. Keep credentials, deployment, public sharing, paid actions, hardware and submission outside this coding task unless separately authorized. Work locally on every independent part. Return changes, commands, observed outcomes, open prerequisites and evidence for AC-F027-01 through AC-F027-06. Do not mark real integrations complete from fixtures. Stop before the next feature.
