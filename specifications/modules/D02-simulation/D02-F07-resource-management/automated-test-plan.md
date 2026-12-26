# D02-F07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/WorkerBudget.ts` | Exhaust capacity, cancel one run and admit one waiting run exactly once. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `workspace` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D02-F07.test.mjs` to implement | Worker crash marks run incomplete and releases its lease, never transfers state to the next run.  |
| Integration | [Scenario](fixtures/integration.json) | Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. Measure live worker count and retained buffers after repeated resets. |

```sh
npm run cases -- D02-F07
npm run test:feature -- D02-F07
node --test tests/integration/D02-F07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D02-F07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
