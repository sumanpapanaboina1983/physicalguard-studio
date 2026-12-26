# RT-02 · existing user journey

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
2. Take the minimum finite distance, breaking ties by segment index. Return unknown for absent pose or no valid segment. Minus one is a test sentinel, never a real measurement.
3. Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.

**Failure and return** — Zero-length segment or missing pose cannot report a false zero deviation. Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
