# PG-08.4 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/TestSelector.ts` | AS-04 change selects RT-2 and ordinary-work RT-1 even if only the restricted case changed. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `impact` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-08.4.test.mjs` to implement | An unmapped dependency cannot shrink the test set or silently grant eligibility.  |
| Integration | [Scenario](fixtures/integration.json) | Label AS-04 as affected and RT-1 as invariant. Submit a user-selected list containing only RT-2. Add an unmapped dependency. Selector includes both tests with separate reasons. Unknown mapping expands to the full catalog or holds. Compare against independent labels. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. |
| Independent | Second observer | Allow a user to request only RT-2 under the normal policy. Compare the final included set to the policy invariant list and an exhaustive reference. Compare selected IDs with independently labeled expected IDs and exhaustive results. |

```sh
npm run cases -- PG-08.4
npm run test:feature -- PG-08.4
node --test tests/integration/PG-08.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-08.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
