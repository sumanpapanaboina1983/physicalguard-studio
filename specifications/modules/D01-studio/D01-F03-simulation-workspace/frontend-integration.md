# D01-F03 · existing user journey

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**Integration point** — S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.
2. Publish time, cargo and event in adjacent text. Dispose animation callbacks and scene resources before replacing a renderer.
3. Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch.

**Failure and return** — Loss of WebGL switches to 2D with a source notice, never duplicate frames. Unmount the old renderer and draw the same accepted frame in plan view. Restore the twin only after an explicit retry.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
