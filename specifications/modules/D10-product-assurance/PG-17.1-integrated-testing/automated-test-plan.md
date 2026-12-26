# PG-17.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tests/journeys and tests/integration` | A fresh visitor completes the main journey and separate visitor still sees the baseline. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `commit` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-17.1.test.mjs` to implement | Dropping a required evidence link causes a failing assertion with a reproducible trace.  |
| Integration | [Scenario](fixtures/integration.json) | Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. |
| Independent | Second observer | Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. Re-run on a fresh checkout against independently fixed expected outcomes. |

```sh
npm run cases -- PG-17.1
npm run test:feature -- PG-17.1
node --test tests/integration/PG-17.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-17.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
