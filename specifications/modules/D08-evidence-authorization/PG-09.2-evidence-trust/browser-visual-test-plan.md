# PG-09.2 · consumer verification

Proposed Playwright file `tests/browser/PG-09.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-09.2.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.
- **Act** — Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.
- **Assert** — Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action.
- **Adverse state** — Valid digest alone or client-supplied verdict cannot confer sufficient trust.
- **Re-entry** — Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
