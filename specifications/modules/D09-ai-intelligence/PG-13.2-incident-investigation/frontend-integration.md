# PG-13.2 · existing user journey

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**Integration point** — S02/S08 · #mission → #incident in js/views.js V.inspector, V.timeline and V.incident. Preserve #st3, #cmdOk and #cmdNo. Validate the selected machine, freshness and acknowledgment.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward.
2. Separate confirmed events from hypotheses and missing signals. Display the cited frame and let a reviewer replay the underlying observation. Require a separate measured event for recovery.
3. Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor.

**Failure and return** — No telemetry cannot become proof of safe recovery. Later events stay hidden during replay. Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
