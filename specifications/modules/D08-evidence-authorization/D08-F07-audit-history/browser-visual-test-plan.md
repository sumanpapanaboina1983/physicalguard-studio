# D08-F07 · consumer verification

Proposed Playwright file `tests/browser/D08-F07.spec.mjs`. After creating it run `npm run test:e2e -- D08-F07.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally.
- **Act** — In Evidence open the planned Activity tab, page through records and return from an entity deep link.
- **Assert** — Ordered IDs, subject and reason match the journal. The current page excludes foreign records and raw payloads.
- **Adverse state** — Rolled-back operation has no success event. Retry or replay cannot duplicate a decision.
- **Re-entry** — Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
