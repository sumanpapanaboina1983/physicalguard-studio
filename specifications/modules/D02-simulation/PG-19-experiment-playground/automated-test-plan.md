# PG-19 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/ExperimentCoordinator.ts` | Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshotId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-19.test.mjs` to implement | Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback.  |
| Integration | [Scenario](fixtures/integration.json) | Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. Inspect both run snapshots and verify original evidence remains unchanged. |

```sh
npm run cases -- PG-19
npm run test:feature -- PG-19
node --test tests/integration/PG-19.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-19.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
