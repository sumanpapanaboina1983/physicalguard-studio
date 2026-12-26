# D00-F08 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `.github/workflows/verify.yml and tools/check.mjs` | A clean checkout verifies a pinned revision and saves test counts. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `commit` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F08.test.mjs` to implement | A failing assertion or empty required suite blocks promotion.  |
| Integration | [Scenario](fixtures/integration.json) | Run the pipeline against one failing assertion, an empty required suite and a corrected fixture on three temporary revisions. Only the last may reach a preview gate. Inspect each result for exact commit, suite name, actual count and a redacted failure attachment. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. |
| Independent | Second observer | Simulate an empty report returned with exit zero and a required suite reported as skipped. Both must keep preview promotion closed. Inspect the CI exit code on a deliberately failing temporary branch. |

```sh
npm run cases -- D00-F08
npm run test:feature -- D00-F08
node --test tests/integration/D00-F08.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F08.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
