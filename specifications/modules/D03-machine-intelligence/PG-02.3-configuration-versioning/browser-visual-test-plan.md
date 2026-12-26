# PG-02.3 · consumer verification

Proposed Playwright file `tests/browser/PG-02.3.spec.mjs`. After creating it run `npm run test:e2e -- PG-02.3.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector.
- **Act** — Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.
- **Assert** — Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only.
- **Adverse state** — Concurrent stale parent edit yields a conflict and refresh path.
- **Re-entry** — The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
