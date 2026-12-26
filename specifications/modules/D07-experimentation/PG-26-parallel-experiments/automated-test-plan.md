# PG-26 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/BranchPool.ts` | Two variants start from the same seed and changing one leaves the other intact. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `baseRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-26.test.mjs` to implement | Worker crash or cancellation releases only its own lease and cannot report pass.  |
| Integration | [Scenario](fixtures/integration.json) | Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. Compare categorical outcomes and peak worker counts with serial control. |

```sh
npm run cases -- PG-26
npm run test:feature -- PG-26
node --test tests/integration/PG-26.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-26.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
