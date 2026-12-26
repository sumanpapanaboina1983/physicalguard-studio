# PG-29 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/RemediationMatrix.ts` | A slower compliant variant can remain feasible while a faster violating one is excluded. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshotRefs` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-29.test.mjs` to implement | Incomparable or incomplete coverage prevents ranking and never implies approval.  |
| Integration | [Scenario](fixtures/integration.json) | Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible. |
| Independent | Second observer | Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. Recompute the feasible set directly from mandatory constraints and inspect exclusions. |

```sh
npm run cases -- PG-29
npm run test:feature -- PG-29
node --test tests/integration/PG-29.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-29.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
