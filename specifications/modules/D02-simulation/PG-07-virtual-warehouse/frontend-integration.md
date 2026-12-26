# PG-07 · existing user journey

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S02 · #mission in js/views.js V.mission, V.inspector and V.timeline. Keep twin.js and plan.js synchronized with robot selection. Use #st3 for the fault and keep the other machine isolated.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused.
2. Require the parcel footprint to be inside staging after release. Emit one delivery transition and update plan and twin from the same frame.
3. Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch.

**Failure and return** — Crossing a boundary without observed grasp never marks stock delivered. Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
