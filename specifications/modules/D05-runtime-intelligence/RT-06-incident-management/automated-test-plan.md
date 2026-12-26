# RT-06 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/IncidentTimeline.ts` | Recovery closes the operational episode with a pending verification task. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `incidentId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-06.test.mjs` to implement | A second mission or a replay cannot dismiss the original task.  |
| Integration | [Scenario](fixtures/integration.json) | Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. Read incident history after a new mission and ensure original records persist. |

```sh
npm run cases -- RT-06
npm run test:feature -- RT-06
node --test tests/integration/RT-06.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-06.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
