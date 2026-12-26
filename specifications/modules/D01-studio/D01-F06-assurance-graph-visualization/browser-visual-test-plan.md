# D01-F06 · consumer verification

Proposed Playwright file `tests/browser/D01-F06.spec.mjs`. After creating it run `npm run test:e2e -- D01-F06.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.
- **Act** — Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.
- **Assert** — Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope.
- **Adverse state** — Unknown dependency has explicit text and a fallback action even if the graph fails.
- **Re-entry** — The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
