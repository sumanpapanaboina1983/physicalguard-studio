# RT-08 · existing user journey

**v3 handoff** · Existing source root `packages/runtime/src/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Keep adapters outside the domain. Add a failing test at the consuming boundary before wiring the screen.

**Integration point** — Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell.

This feature has no new Studio destination. Run the relevant operator or consumer workflow. Document browser checks as not applicable only when the change has no visible impact.

1. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.
2. Feed normalized frames through RT-01 with recording provenance. Reject unmapped or inconsistent frames and mark operator controls unavailable.
3. No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately.

**Failure and return** — An unknown transform is quarantined. No hardware publishers or credentials are loaded. Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
