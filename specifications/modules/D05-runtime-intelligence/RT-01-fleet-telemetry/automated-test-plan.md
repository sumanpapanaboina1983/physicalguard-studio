# RT-01 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/TelemetryReducer.ts` | Interleaved Relay and Atlas samples populate separate inspectors. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `machineId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-01.test.mjs` to implement | Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot.  |
| Integration | [Scenario](fixtures/integration.json) | Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. |
| Independent | Second observer | Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. Compare reduced positions with per-robot source streams including duplicates. |

```sh
npm run cases -- RT-01
npm run test:feature -- RT-01
node --test tests/integration/RT-01.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-01.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
