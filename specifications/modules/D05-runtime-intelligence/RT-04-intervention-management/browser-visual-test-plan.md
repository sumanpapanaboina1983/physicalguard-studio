# RT-04 · consumer verification

Proposed Playwright file `tests/browser/RT-04.spec.mjs`. After creating it run `npm run test:e2e -- RT-04.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.
- **Act** — Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
- **Assert** — Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.
- **Adverse state** — Rejected or expired pause creates no authorization. Edge stop remains an independent event.
- **Re-entry** — Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
