# RT-01 · consumer verification

Proposed Playwright file `tests/browser/RT-01.spec.mjs`. After creating it run `npm run test:e2e -- RT-01.spec.mjs --project=chromium` and repeat in additional browsers once configured.

## Critical path

- **Arrange** — S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.
- **Act** — Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.
- **Assert** — Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch.
- **Adverse state** — Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot.
- **Re-entry** — Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.

Use 1440×900, 1280×800 and 390×844 for a first pass. Add keyboard-only, 200% zoom, reduced motion and font failure. Freeze event time for screenshots. Mask no decision fields. Compare subject, visible status, labels, focus after return and bounding boxes before accepting a diff.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
