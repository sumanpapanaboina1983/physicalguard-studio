# D00-F09 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `infrastructure/aws and tests/performance` | At the last permitted unit exactly one call succeeds and later optional work is disabled. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `service` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F09.test.mjs` to implement | Unknown allowance or concurrent exhaustion denies paid paths without losing the local demo.  |
| Integration | [Scenario](fixtures/integration.json) | Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. |
| Independent | Second observer | Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. Reconcile metered events with billing records, indicating lag and credits. |

```sh
npm run cases -- D00-F09
npm run test:feature -- D00-F09
node --test tests/integration/D00-F09.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F09.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
