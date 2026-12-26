# PG-10.1 · existing user journey

**v3 handoff** · Existing source root `packages/authorization/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Follow the diagnostic recording path from apps/bridge to apps/api/src/parse.ts. A diagnostic grants no approval.

**Integration point** — S07 · #evidence in js/views-trust.js V.evidence and js/views.js V.dlgApprove. Recheck stale scope server-side on #approveOk. Preserve #ack and rejection.

Use the original rendering path in apps/studio. Follow the view file above, js/app.js and apps/bridge before adding an adapter. Do not replace navigation, visual tokens or working presets. For new nested views, confirm the parent exists and add stable role-based controls.

1. Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review.
2. Return held or eligible with reasons and next checks. Never write an approval here. Recompute inside the review transaction and reject any changed basis.
3. The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection.

**Failure and return** — Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold. List each unmet obligation with its source. Recompute against a fresh snapshot after remediation.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
