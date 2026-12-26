# D01-F03 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views.js with apps/bridge for new integrations` | Switching from 3D to plan at the latch event shows the same pose and cargo. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `runId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F03.test.mjs` to implement | Loss of WebGL switches to 2D with a source notice, never duplicate frames.  |
| Integration | [Scenario](fixtures/integration.json) | Pause on the first latch-open frame and record run, sequence, parcel and pose. Switch to plan and back. Force context loss in a test harness. Same cursor and cargo in both views. A single plan renderer takes over and no new run or duplicate animation loop appears. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. |
| Independent | Second observer | Pause on a latch change, force WebGL loss and compare projected object IDs, position and tick to the stored frame through the plan fallback. Compare visible coordinates with the pinned trace on both renderers. |

```sh
npm run cases -- D01-F03
npm run test:feature -- D01-F03
node --test tests/integration/D01-F03.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F03.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
