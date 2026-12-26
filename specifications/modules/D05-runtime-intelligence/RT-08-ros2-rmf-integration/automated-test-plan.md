# RT-08 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/RecordedFleetBridge.ts` | A known recorded pose renders in the correct warehouse lane with recording provenance. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `recording` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-08.test.mjs` to implement | An unknown transform is quarantined. No hardware publishers or credentials are loaded.  |
| Integration | [Scenario](fixtures/integration.json) | Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. |
| Independent | Second observer | Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. Replay the same recording through a reference transform and compare poses. |

```sh
npm run cases -- RT-08
npm run test:feature -- RT-08
node --test tests/integration/RT-08.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-08.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
