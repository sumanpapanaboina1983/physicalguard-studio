# PG-03.4 · existing user journey

**v3 handoff** · Existing source root `packages/machines/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S03 · #machines in js/views-machines.js V.mCaps and V.explorer. Preserve trace drill-down, declared versus observed capabilities, composition and separate permission state.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run.
2. Emit CAP-07 only for the complete test sequence. Separate evidence of capability from permission to perform it. Extend the grammar explicitly for later policies.
3. Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row.

**Failure and return** — Out-of-order, interrupted or cross-robot events cannot be combined into a finding. Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
