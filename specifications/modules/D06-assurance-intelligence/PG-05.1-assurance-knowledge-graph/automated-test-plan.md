# PG-05.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/DependencyGraph.ts` | Selecting controller shows the complete chain to a release with source IDs. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `version` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-05.1.test.mjs` to implement | Reject dangling edges, incompatible types and unsupported dependency cycles.  |
| Integration | [Scenario](fixtures/integration.json) | Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. |
| Independent | Second observer | Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. Compare forward and reverse reachability with a manually enumerated graph. |

```sh
npm run cases -- PG-05.1
npm run test:feature -- PG-05.1
node --test tests/integration/PG-05.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-05.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
