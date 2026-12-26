# PG-08.2 · existing user journey

**v3 handoff** · Existing source root `packages/experiments/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S10 · #lab → Validation in js/views-lab.js V.validation, V.vCat and V.vCov. Bind the existing catalog, selection and coverage panels to measured results and show unknowns.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return.
2. Reconcile requested versus final IDs. For the projection incomplete counts every non-pass/non-fail, including stopped jobs. Surface known failures even when another job is incomplete.
3. Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure.

**Failure and return** — Cancelling mid-suite preserves finished evidence and excludes pending items from passes. Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
