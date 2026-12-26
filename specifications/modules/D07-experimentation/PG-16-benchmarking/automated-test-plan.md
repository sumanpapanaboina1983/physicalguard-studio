# PG-16 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/compare.mjs and a separate BenchmarkHarness caller` | Identical comparable runs show counts, matched judgments and links to raw case results. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `frozenInputs` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-16.test.mjs` to implement | Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A.  |
| Integration | [Scenario](fixtures/integration.json) | Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible. |
| Independent | Second observer | Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. Recalculate set differences and timing medians from raw exports without selector logic. |

```sh
npm run cases -- PG-16
npm run test:feature -- PG-16
node --test tests/integration/PG-16.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-16.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
