# PG-08.4 · consumer verification

Proposed Playwright file `tests/browser/PG-08.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-08.4.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns.
- **Act** — Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.
- **Assert** — Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure.
- **Adverse state** — An unmapped dependency cannot shrink the test set or silently grant eligibility.
- **Re-entry** — Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
