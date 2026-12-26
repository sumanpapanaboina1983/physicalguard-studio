# D00-F06 · consumer verification

Use a clean terminal or independent test client. Add a Playwright test only if the changed behavior is exposed in Studio or through a public link.

## Critical path

- **Arrange** — Domain layer · packages/core/src and packages/contracts/src. Keep browser and SQL imports out. Exercise functions directly and through apps/api/src.
- **Act** — Run the headless adapter in a new Node process and send the same scoped fixture through the browser bridge.
- **Assert** — Compare normalized outcome, reason order and number of committed mutations. Do not attach a UI dependency to the pure package.
- **Adverse state** — Importing DOM, cloud SDK or model packages into the core fails the boundary test.
- **Re-entry** — Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.

Compare captured fields, redaction, return status and missing prerequisites. Keep workflow receipts outside public assets. If only internal work changes, preserve a short rationale in the review report instead of an invented visual pass.

Capture any released UI with a second browser context. Keep visual approval separate from functional automation. [Full protocol](../../../acceptance/visual-test-plan.md)
