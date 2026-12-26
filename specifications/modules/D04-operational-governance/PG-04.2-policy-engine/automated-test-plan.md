# PG-04.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/PolicyEvaluator.ts` | Standard stock in authorized A allows, controlled stock without separate authority denies and missing site holds. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `ruleSet` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-04.2.test.mjs` to implement | Overlapping allow cannot defeat matching deny. Absent control yields no permit.  |
| Integration | [Scenario](fixtures/integration.json) | Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. |
| Independent | Second observer | Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. Run hand-authored truth table in both rule orders without importing evaluator code. |

```sh
npm run cases -- PG-04.2
npm run test:feature -- PG-04.2
node --test tests/integration/PG-04.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-04.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
