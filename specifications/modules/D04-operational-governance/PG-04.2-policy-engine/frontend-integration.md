# PG-04.2 · existing user journey

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.
2. Return ordered rule IDs and missing prerequisites with the decision. Dispatch only on explicit allow after a separate fresh enforcement check.
3. Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission.

**Failure and return** — Overlapping allow cannot defeat matching deny. Absent control yields no permit. Hold the request, expose missing facts and evaluate a new complete request before allowing any action.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
