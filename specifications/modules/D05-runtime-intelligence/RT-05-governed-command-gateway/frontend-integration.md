# RT-05 · existing user journey

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
2. On dropped acknowledgment expose unconfirmed state and query prior receipt. Even a matching acknowledgment requires separate observed motion confirmation.
3. Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.

**Failure and return** — Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion. Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
