# RT-02 · consumer verification

Proposed Playwright file `tests/browser/RT-02.spec.mjs`. After creating it run `npm run test:e2e -- RT-02.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.
- **Act** — Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
- **Assert** — Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.
- **Adverse state** — Zero-length segment or missing pose cannot report a false zero deviation.
- **Re-entry** — Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
