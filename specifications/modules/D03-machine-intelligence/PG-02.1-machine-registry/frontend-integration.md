# PG-02.1 · existing user journey

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S03 · #machines in js/views-machines.js V.registry, V.regForm, V.machine, V.mConf and V.partList. Bind versioned manifests to the existing editor, fork and part inspector.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider.
2. Search by name and ID with a stable sort and cursor. The projected physical count is within requestScope, even when another workspace uses the same external label.
3. Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only.

**Failure and return** — Duplicate external ID in the same scope returns conflict with no second row. Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
