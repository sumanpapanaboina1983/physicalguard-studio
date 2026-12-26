# PG-13.3 · existing user journey

**v3 handoff** · Existing source root `packages/advisory/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). The offline adapter labels its output as a template. A model must never write a decision.

**Integration point** — S09 · Planned contextual drawer inside js/views.js V.shell. No Copilot screen is included. Use packages/advisory and adapters/ai. Expose citations and keep actions advisory.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace.
2. Project a sandbox diff with cited cause and retests. Apply only through normal authoring and reviewer workflows after separate explicit action.
3. Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation.

**Failure and return** — A suggestion to waive mandatory evidence is rejected before any state mutation. Reject the suggestion, display the immutable test requirements and allow a constrained draft.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
