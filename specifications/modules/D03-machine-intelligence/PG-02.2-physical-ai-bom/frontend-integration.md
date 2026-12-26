# PG-02.2 · existing user journey

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.
2. Write the manifest and relationship rows atomically and show changes in the exploded component view. Export schema plus source digest for revalidation.
3. Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only.

**Failure and return** — Duplicate component, unknown major version or dangling reference fails without modifying the active manifest. Report the owning and referenced component IDs. Correct the source and stage a complete reimport.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
