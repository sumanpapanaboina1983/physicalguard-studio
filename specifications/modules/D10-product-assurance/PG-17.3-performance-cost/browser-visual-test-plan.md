# PG-17.3 · consumer verification

Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link.

## Critical path

- **Arrange** — Operator runbook · infrastructure and evidence/deployment-verification. Surface only user-relevant availability or fallback in V.shell.
- **Act** — Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant.
- **Assert** — No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately.
- **Adverse state** — Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate.
- **Re-entry** — Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns.

Compare captured fields, redaction, return status and missing prerequisites. Keep workflow receipts outside public assets. If only internal work changes, preserve a short rationale in the review report instead of an invented visual pass.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
