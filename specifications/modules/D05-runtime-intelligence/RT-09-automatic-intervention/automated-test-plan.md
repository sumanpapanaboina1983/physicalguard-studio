# RT-09 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/SimulatedPauseRule.ts` | A matching enabled synthetic case requests exactly one governed virtual pause. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `policyRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-09.test.mjs` to implement | Missing evidence, AI-only advice, expired authorization or return command cannot trigger automation.  |
| Integration | [Scenario](fixtures/integration.json) | Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. Confirm zero external transports and no automatic recovery in negative cases. |

```sh
npm run cases -- RT-09
npm run test:feature -- RT-09
node --test tests/integration/RT-09.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-09.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
