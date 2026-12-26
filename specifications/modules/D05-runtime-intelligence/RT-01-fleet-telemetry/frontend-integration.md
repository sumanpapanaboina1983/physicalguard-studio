# RT-01 · existing user journey

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.
2. On reconnect obtain a trusted snapshot then rebase the local cursor. Throttle display updates independently of observation ingest.
3. Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch.

**Failure and return** — Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. Label the last reading stale, request a full authorized state and bind a fresh stream cursor.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
