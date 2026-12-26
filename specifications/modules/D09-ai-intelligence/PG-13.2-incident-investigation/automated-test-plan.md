# PG-13.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/IncidentExplainer.ts` | An unacknowledged pause is described as pending and cites the proposal event. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `incidentId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-13.2.test.mjs` to implement | No telemetry cannot become proof of safe recovery. Later events stay hidden during replay.  |
| Integration | [Scenario](fixtures/integration.json) | Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. Compare answer timeline with the incident record at two cutoffs. |

```sh
npm run cases -- PG-13.2
npm run test:feature -- PG-13.2
node --test tests/integration/PG-13.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-13.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
