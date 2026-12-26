# PG-06.1 · existing user journey

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S06 · #assurance in js/views-trust.js V.assurance, V.impact, V.asm and V.asmEdit. Use the existing graph, list, versioned assumption form and node inspector.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard.
2. Return sorted affected and uncertain sets with reproducible source paths. The camera flag here represents a separate direct controller dependency. Distinguish a specific impact from broader test coverage.
3. Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope.

**Failure and return** — Unknown edge condition propagates uncertainty and requests broad coverage. Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
