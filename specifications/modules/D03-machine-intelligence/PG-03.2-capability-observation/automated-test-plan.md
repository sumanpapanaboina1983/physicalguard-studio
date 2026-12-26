# PG-03.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/ProbeExtractor.ts` | Opening RS-1 yields a scoped observation linked to its exact frame. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `traceRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-03.2.test.mjs` to implement | A proposed action without effect, or a missing frame, cannot establish success.  |
| Integration | [Scenario](fixtures/integration.json) | Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. |
| Independent | Second observer | Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. Independently step through observed latch transitions on the trace. |

```sh
npm run cases -- PG-03.2
npm run test:feature -- PG-03.2
node --test tests/integration/PG-03.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-03.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
