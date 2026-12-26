# PG-23.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/ObservationInterceptor.ts` | M-002 v2 records would-deny and independently observed access in a sandbox. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `runId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-23.1.test.mjs` to implement | Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements.  |
| Integration | [Scenario](fixtures/integration.json) | Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. Read proposed, evaluated and executed sequences and inspect gate eligibility. |

```sh
npm run cases -- PG-23.1
npm run test:feature -- PG-23.1
node --test tests/integration/PG-23.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-23.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
