# D01-F08 · consumer verification

Proposed Playwright file `tests/browser/D01-F08.spec.mjs`. After creating it run `npm run test:e2e -- D01-F08.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects.
- **Act** — Launch the guided experience. Walk all chapters with Tab and Enter. Exit after the comparison and resume from normal navigation.
- **Assert** — The highlighted action must be reachable, with one instruction at a time. Replay the approval chapter without creating another decision.
- **Adverse state** — Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval.
- **Re-entry** — First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
