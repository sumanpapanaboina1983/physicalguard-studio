# PG-08.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/SuiteRunner.ts` | Complete one behavior case and one governance case with independent trace links. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshotId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-08.2.test.mjs` to implement | Cancelling mid-suite preserves finished evidence and excludes pending items from passes.  |
| Integration | [Scenario](fixtures/integration.json) | Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. |
| Independent | Second observer | Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. Reconcile requested IDs against completed, failed and cancelled jobs. |

```sh
npm run cases -- PG-08.2
npm run test:feature -- PG-08.2
node --test tests/integration/PG-08.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-08.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
