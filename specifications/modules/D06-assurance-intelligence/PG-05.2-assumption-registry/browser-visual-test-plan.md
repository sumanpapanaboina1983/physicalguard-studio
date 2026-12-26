# PG-05.2 · consumer verification

Proposed Playwright file `tests/browser/PG-05.2.spec.mjs`. After creating it run `npm run test:e2e -- PG-05.2.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.
- **Act** — Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.
- **Assert** — Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope.
- **Adverse state** — Missing predicate version or scope prevents use as support. Failed attempts never prove inability.
- **Re-entry** — Display the three bounded observations without generalizing inability. Show v2 contradiction, scope, source frame and the review task.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
