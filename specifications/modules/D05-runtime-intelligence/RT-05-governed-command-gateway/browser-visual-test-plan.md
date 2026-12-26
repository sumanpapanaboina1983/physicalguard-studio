# RT-05 · consumer verification

Proposed Playwright file `tests/browser/RT-05.spec.mjs`. After creating it run `npm run test:e2e -- RT-05.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.
- **Act** — Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
- **Assert** — Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.
- **Adverse state** — Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion.
- **Re-entry** — One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
