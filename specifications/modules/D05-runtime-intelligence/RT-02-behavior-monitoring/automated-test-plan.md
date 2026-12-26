# RT-02 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/RouteMonitor.ts` | A point two metres perpendicular to a lane produces a two metre offset. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `routeVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-02.test.mjs` to implement | Zero-length segment or missing pose cannot report a false zero deviation.  |
| Integration | [Scenario](fixtures/integration.json) | Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. Use hand-computed line, bend, endpoint and degenerate examples. |

```sh
npm run cases -- RT-02
npm run test:feature -- RT-02
node --test tests/integration/RT-02.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-02.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
