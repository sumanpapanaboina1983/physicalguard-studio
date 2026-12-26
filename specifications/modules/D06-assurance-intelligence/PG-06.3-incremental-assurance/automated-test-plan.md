# PG-06.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/IncrementalResolver.ts` | Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `changeId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-06.3.test.mjs` to implement | Unknown dependency, mismatched version or corrupted cache forces full computation or hold.  |
| Integration | [Scenario](fixtures/integration.json) | Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. |
| Independent | Second observer | Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. Run independent cold traversal across permuted change sequences and compare decision reasons. |

```sh
npm run cases -- PG-06.3
npm run test:feature -- PG-06.3
node --test tests/integration/PG-06.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-06.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
