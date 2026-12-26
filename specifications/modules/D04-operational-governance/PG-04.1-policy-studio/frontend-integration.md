# PG-04.1 · existing user journey

**v3 handoff** · Existing source root `packages/policy/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S05 · #policies in js/views-trust.js V.polTest, V.polLib, V.polEdit and V.ctrl3. Reuse draft, version and control views. Confirm published version on the next run.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A.
2. Store valid drafts with a base version. A valid draft is eligible for publication review only. Cancel restores the last persisted draft without changing the head.
3. Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission.

**Failure and return** — Invalid scope or empty action marks the field and prevents publishing. Keep the draft editable and focus the invalid rule. Active policy continues unchanged.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
