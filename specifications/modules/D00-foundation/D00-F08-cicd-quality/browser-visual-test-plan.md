# D00-F08 · consumer verification

Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link.

## Critical path

- **Arrange** — CI / verification · tests and evidence. Exercise the actual app and keep internal reports outside public navigation.
- **Act** — Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable.
- **Assert** — Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app.
- **Adverse state** — A failing assertion or empty required suite blocks promotion.
- **Re-entry** — Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment.

Compare captured fields, redaction, return status and missing prerequisites. Keep workflow receipts outside public assets. If only internal work changes, preserve a short rationale in the review report instead of an invented visual pass.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
