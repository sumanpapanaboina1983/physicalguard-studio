# PG-04.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/DecisionPreview.ts` | Switch from floor to experiment and see the scope precondition change with trace. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `draft` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-04.3.test.mjs` to implement | Testing a hypothetical distinct authorization never binds a real control or issues approval.  |
| Integration | [Scenario](fixtures/integration.json) | Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. |
| Independent | Second observer | Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. Compare decision trace to stored rule version and count mutations before and after. |

```sh
npm run cases -- PG-04.3
npm run test:feature -- PG-04.3
node --test tests/integration/PG-04.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-04.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
