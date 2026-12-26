# PG-18.1 · existing user journey

**v3 handoff** · Existing source root `tests/`. [Stack and import rules](../../../tech-stack.md) · [Screen map](../../../experience-design/screen-integration-map.md). Extend the existing [test suites](../../../../tests/README.md). Capture a fresh result under the feature evidence path.

**Integration point** — Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell.

This feature has no new Studio destination. Run the relevant operator or consumer workflow. Document browser checks as not applicable only when the change has no visible impact.

1. Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.
2. Exercise failure and rollback on a controlled preview only. If the public revision regresses retain incident evidence and repeat checks against the restored deployment.
3. No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately.

**Failure and return** — Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200. Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile.

For visible changes, capture before and after at the same route, selection, time and source. Preserve focus on recovery. Use the [eight existing references](../../../experience-design/screen-catalog.md), [upgrade procedure](../../../experience-design/frontend-upgrade.md) and [integration map](../../../experience-design/screen-integration-map.md).
