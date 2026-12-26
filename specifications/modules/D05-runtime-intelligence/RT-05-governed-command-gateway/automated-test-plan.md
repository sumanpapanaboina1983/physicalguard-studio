# RT-05 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/CommandGateway.ts` | One approved simulated pause produces one send and a matching acknowledgment. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `commandId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-05.test.mjs` to implement | Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion.  |
| Integration | [Scenario](fixtures/integration.json) | Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. Compare transport spy and observed robot motion with the command log. |

```sh
npm run cases -- RT-05
npm run test:feature -- RT-05
node --test tests/integration/RT-05.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-05.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
