# PG-26 · existing user journey

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.
2. On crash preserve sibling results and release only the crashed lease. The matrix assumes all non-crashed jobs finish successfully and workers overlap up to capacity.
3. Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence.

**Failure and return** — Worker crash or cancellation releases only its own lease and cannot report pass. Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
