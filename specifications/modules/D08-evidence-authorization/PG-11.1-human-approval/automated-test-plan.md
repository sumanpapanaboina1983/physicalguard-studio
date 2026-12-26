# PG-11.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/ReviewTransaction.ts` | A fictional reviewer explicitly acknowledges restrictions and can approve once or reject with reason. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `assessmentId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-11.1.test.mjs` to implement | Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision.  |
| Integration | [Scenario](fixtures/integration.json) | Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection. |
| Independent | Second observer | Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. Race two writes on separate connections and independently count committed decisions. |

```sh
npm run cases -- PG-11.1
npm run test:feature -- PG-11.1
node --test tests/integration/PG-11.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-11.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
