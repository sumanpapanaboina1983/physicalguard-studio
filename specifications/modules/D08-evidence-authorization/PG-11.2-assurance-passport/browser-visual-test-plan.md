# PG-11.2 · consumer verification

Proposed Playwright file `tests/browser/PG-11.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-11.2.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S07 · #evidence → Passports and Challenge in js/views-trust.js. Preserve PG.passportJSON, frozen evidence and separate current standing. Keep site, loss and expiry distinct.
- **Act** — Open the two historical records. Export the same issuance before and after a rerun and request use in Warehouse B.
- **Assert** — The original references remain visible and identical. The distinct current-use check may deny. Do not mutate the printable body.
- **Adverse state** — Attempted use at Warehouse B is denied while the original Warehouse A record stays visible.
- **Re-entry** — Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
