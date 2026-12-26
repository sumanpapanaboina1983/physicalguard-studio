# PG-05.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/AssumptionEditor.ts` | AS-04 shows bounded v1 observations and a v2 contradiction after discovery. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `id` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-05.2.test.mjs` to implement | Missing predicate version or scope prevents use as support. Failed attempts never prove inability.  |
| Integration | [Scenario](fixtures/integration.json) | Record three unsuccessful v1 attempts at RS-1. Add one linked v2 observation of opening under the same scenario. Display the three bounded observations without generalizing inability. Show v2 contradiction, scope, source frame and the review task. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. |
| Independent | Second observer | Attach an eligible v2 latch counterexample to AS-04 and then remove the predicate version in a draft. Compare historic v1 status and candidate uncertainty. Check graph and list against the original test assertion and counterexample. |

```sh
npm run cases -- PG-05.2
npm run test:feature -- PG-05.2
node --test tests/integration/PG-05.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-05.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
