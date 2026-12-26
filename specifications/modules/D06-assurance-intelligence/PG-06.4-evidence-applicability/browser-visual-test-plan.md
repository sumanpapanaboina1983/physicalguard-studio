# PG-06.4 · consumer verification

Proposed Playwright file `tests/browser/PG-06.4.spec.mjs`. After creating it run `npm run test:e2e -- PG-06.4.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.
- **Act** — Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.
- **Assert** — Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action.
- **Adverse state** — At validUntil or on a missing fingerprint the check fails closed even if the original test passed.
- **Re-entry** — Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
