# PG-16 · consumer verification

Proposed Playwright file `tests/browser/PG-16.spec.mjs`. After creating it run `npm run test:e2e -- PG-16.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S10 · #lab → Validation → Benchmark in js/views-lab.js V.vBench with js/catalog.js. Pin the comparison scope and distinguish the demo catalog from real test timings.
- **Act** — Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case.
- **Assert** — Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible.
- **Adverse state** — Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A.
- **Re-entry** — First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
