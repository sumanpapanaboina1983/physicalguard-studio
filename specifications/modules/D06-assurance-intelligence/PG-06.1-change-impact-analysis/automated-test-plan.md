# PG-06.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/ImpactWalker.ts` | Controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `diff` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-06.1.test.mjs` to implement | Unknown edge condition propagates uncertainty and requests broad coverage.  |
| Integration | [Scenario](fixtures/integration.json) | Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. |
| Independent | Second observer | Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. Compare visited IDs against hand-labeled controller and unrelated-component changes. |

```sh
npm run cases -- PG-06.1
npm run test:feature -- PG-06.1
node --test tests/integration/PG-06.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-06.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
