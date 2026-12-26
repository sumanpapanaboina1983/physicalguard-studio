# D00-F05 · consumer verification

Proposed Playwright file `tests/browser/D00-F05.spec.mjs`. After creating it run `npm run test:e2e -- D00-F05.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S01/S12 · js/views.js V.welcome, V.shell and V.dlgWork. Keep #launch, #explore, #resetBtn, focus restoration, local font and the apps/bridge opt-in panel.
- **Act** — Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset.
- **Assert** — Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation.
- **Adverse state** — A host without trusted transaction support blocks authorization rollout even when static hosting works.
- **Re-entry** — B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
