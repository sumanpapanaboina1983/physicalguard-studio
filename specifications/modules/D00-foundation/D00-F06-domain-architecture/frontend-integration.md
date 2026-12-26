# D00-F06 · existing user journey

**v3 handoff** · Existing source root `infrastructure/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Inspect the root scripts, local migration and preview runbook. Preserve unresolved owner checks.

**Integration point** — Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src.

This feature has no new Studio destination. Run the relevant operator or consumer workflow. Document browser checks as not applicable only when the change has no visible impact.

1. Run the headless adapter in a new Node process and send the same scoped fixture through the browser bridge.
2. Invoke the same pure evaluation from Node and the Studio bridge. Keep presentation labels out of equality checks and reject dependencies on window, AWS or LLM packages.
3. Compare normalized outcome, reason order and number of committed mutations. Do not attach a UI dependency to the pure package.

**Failure and return** — Importing DOM, cloud SDK or model packages into the core fails the boundary test. Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
