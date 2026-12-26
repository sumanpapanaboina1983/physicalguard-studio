# D01-F08 · existing user journey

**v3 handoff** · Existing source root `apps/bridge/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the current Claude export first. Preserve its screen and use apps/bridge to bind real services.

**Integration point** — S01/S02 · js/views.js V.guide and V.presenter with PG.steps in engine.js. Preserve #guideGo and existing g-* actions, benchmark, review and challenge. Test backtracking without repeated side effects.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Launch the guided experience. Walk all chapters with Tab and Enter. Exit after the comparison and resume from normal navigation.
2. After approval offer the Warehouse B challenge, a safe reset and a link back to original evidence. Allow replay without resubmission.
3. The highlighted action must be reachable, with one instruction at a time. Replay the approval chapter without creating another decision.

**Failure and return** — Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval. Return to the first unmet requirement with its action. Never insert evidence to advance a scripted step.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
