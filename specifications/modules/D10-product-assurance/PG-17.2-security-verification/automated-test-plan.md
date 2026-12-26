# PG-17.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tests/security` | Each visitor can read only their records and a reviewer can only approve an eligible exact scope. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `scopeA` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-17.2.test.mjs` to implement | Cross-scope references, expired session and replayed approval cannot create decision or disclose records.  |
| Integration | [Scenario](fixtures/integration.json) | Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. |
| Independent | Second observer | Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. Check direct scoped store counts and redacted access logs after attempted writes. |

```sh
npm run cases -- PG-17.2
npm run test:feature -- PG-17.2
node --test tests/integration/PG-17.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-17.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
