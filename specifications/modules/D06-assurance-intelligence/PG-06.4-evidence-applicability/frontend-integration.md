# PG-06.4 · existing user journey

**v3 handoff** · Existing source root `packages/assurance/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — S07 · #evidence in js/views-trust.js V.evidence. Extend the existing ledger and replay links. Keep diagnostic results separate from authoritative evidence.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay.
2. Return per-dimension explanations and an aggregate result. In the matrix issuedAt is zero. Applicability alone cannot raise the trust level of an observation.
3. Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action.

**Failure and return** — At validUntil or on a missing fingerprint the check fails closed even if the original test passed. Reject reuse, expose the missing dependency and revalidate from a complete observation.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
