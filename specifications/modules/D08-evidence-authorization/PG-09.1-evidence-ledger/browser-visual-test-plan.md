# PG-09.1 · consumer verification

Proposed Playwright file `tests/browser/PG-09.1.spec.mjs`. After creating it run `npm run test:e2e -- PG-09.1.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.
- **Act** — Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.
- **Assert** — Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action.
- **Adverse state** — A conflicting payload under an existing ID is rejected without changing recorded bytes.
- **Re-entry** — Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
