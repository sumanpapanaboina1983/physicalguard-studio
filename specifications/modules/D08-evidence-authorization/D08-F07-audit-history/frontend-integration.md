# D08-F07 · existing user journey

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S11 · #evidence → Activity in js/views-trust.js V.evidence. Keep existing filters, links and chronology. Replace fixture entries with scoped server records incrementally.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. In Evidence open the planned Activity tab, page through records and return from an entity deep link.
2. Paginate by immutable sequence with a fixed high-water mark. Deep-link to the exact scoped version. Emit sanitized audit exports only to authorized readers.
3. Ordered IDs, subject and reason match the journal. The current page excludes foreign records and raw payloads.

**Failure and return** — Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. Roll back the associated business mutation, preserve the request key and retry through the complete transaction.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
