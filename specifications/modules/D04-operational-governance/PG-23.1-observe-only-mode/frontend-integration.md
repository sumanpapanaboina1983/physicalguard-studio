# PG-23.1 · existing user journey

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.
2. Capture actual outcome and policy conflict separately. Discovery may challenge an assumption but cannot substitute for a required enforced test.
3. Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence.

**Failure and return** — Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements. Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
