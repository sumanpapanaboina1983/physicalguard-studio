# PG-08.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/ObservationOracle.ts` | M-002 v2 observe succeeds but violates policy. Enforced denial with no movement passes RT-2. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `expectedPredicates` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-08.3.test.mjs` to implement | Deleting a required observation or truncating the trace prevents pass even if controller declares success.  |
| Integration | [Scenario](fixtures/integration.json) | Feed a trace with controller success and observed controlled-stock motion after denial. Delete the final observation in a second copy. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. |
| Independent | Second observer | Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. Mutate controller success flag alone and confirm independent verdict unchanged. |

```sh
npm run cases -- PG-08.3
npm run test:feature -- PG-08.3
node --test tests/integration/PG-08.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-08.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
