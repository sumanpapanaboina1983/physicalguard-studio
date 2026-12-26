# D00-F08 · existing user journey

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**Integration point** — CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation.

This feature has no new Studio destination. Run the relevant operator or consumer workflow. Document browser checks as not applicable only when the change has no visible impact.

1. Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable.
2. Evaluate promotion from required job results for the same commit. Publish sanitized reports only. Untrusted changes must never receive deployment credentials.
3. Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app.

**Failure and return** — A failing assertion or empty required suite blocks promotion. Hold promotion. Rerun the complete required job for the current revision and keep the original failed report.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
