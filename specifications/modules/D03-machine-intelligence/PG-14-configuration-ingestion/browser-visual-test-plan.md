# PG-14 · consumer verification

Proposed Playwright file `tests/browser/PG-14.spec.mjs`. After creating it run `npm run test:e2e -- PG-14.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector.
- **Act** — Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.
- **Assert** — Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only.
- **Adverse state** — Conflicting reuse of an ID or stale source version is rejected and quarantined.
- **Re-entry** — One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
