# PG-20 · existing user journey

**v3 handoff** · Existing source root `packages/simulation/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Try Workspace → Engineering checks → Run physics check. The 1D slider is independent of the synthetic Lab. See tests/unit/evaluation.test.ts and tests/browser/studio.spec.mjs.

**Integration point** — S04 · #lab in js/views-lab.js V.experiment, V.runs and V.envEdit. Preserve upgrade, required, control and route presets, both renderers and PG.toContract in js/runs.js.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event.
2. Ignore obsolete generations, dispose on failure or exit and preserve the terminal cutoff. The existing scripted Lab must stay visibly separate from measured results.
3. Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence.

**Failure and return** — WASM load failure yields a labeled fallback or unavailable state without authoritative evidence. Terminate partially opened workers, preserve the last accepted cursor and display Retry or a clearly marked fixture. Reopen under a fresh generation.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
