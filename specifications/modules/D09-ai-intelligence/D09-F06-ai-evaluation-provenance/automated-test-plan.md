# D09-F06 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/ModelRunRegister.ts` | A recorded response remains visibly replay even with the same model ID. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `source` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D09-F06.test.mjs` to implement | Over-budget or untraceable output cannot be relabeled as live inference.  |
| Integration | [Scenario](fixtures/integration.json) | Replay stored output for the same model and prompt as a previous live call. Set remaining live allowance to zero. Replay remains labeled with original reference and zero new invocations. Live attempt is denied. Verify no prompt secrets appear in the exported record. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. |
| Independent | Second observer | Run a recording with the same provider identifier as a live response while live budget is disabled. Inspect both provider call count and visible source. Reconcile recorded calls to metered counts and test for sensitive values in logs. |

```sh
npm run cases -- D09-F06
npm run test:feature -- D09-F06
node --test tests/integration/D09-F06.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D09-F06.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
