# PG-29 · consumer verification

Proposed Playwright file `tests/browser/PG-29.spec.mjs`. After creating it run `npm run test:e2e -- PG-29.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings.
- **Act** — Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case.
- **Assert** — Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible.
- **Adverse state** — Incomparable or incomplete coverage prevents ranking and never implies approval.
- **Re-entry** — Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
