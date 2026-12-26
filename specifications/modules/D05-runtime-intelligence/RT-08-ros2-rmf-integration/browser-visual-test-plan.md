# RT-08 · consumer verification

Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link.

## Critical path

- **Arrange** — Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell.
- **Act** — Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.
- **Assert** — No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately.
- **Adverse state** — An unknown transform is quarantined. No hardware publishers or credentials are loaded.
- **Re-entry** — First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints.

Compare captured fields, redaction, return status and missing prerequisites. Keep workflow receipts outside public assets. If only internal work changes, preserve a short rationale in the review report instead of an invented visual pass.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
