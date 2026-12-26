# RT-04 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/ProposalReview.ts` | Approve pause and verify reviewer identity and proposal timestamp before dispatch. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `proposalId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-04.test.mjs` to implement | Rejected or expired pause creates no authorization. Edge stop remains an independent event.  |
| Integration | [Scenario](fixtures/integration.json) | Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. Compare event order with the expected state machine and audit actor. |

```sh
npm run cases -- RT-04
npm run test:feature -- RT-04
node --test tests/integration/RT-04.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-04.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
