# RT-07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/IncidentImpact.ts` | A matching post-recovery M-001 trace resolves the route check while the finding remains in history. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `incidentRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-07.test.mjs` to implement | A previous run, unrelated robot, failed test or aborted replay cannot close it.  |
| Integration | [Scenario](fixtures/integration.json) | Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. Compare claim status with independent evidence times and scope tuple. |

```sh
npm run cases -- RT-07
npm run test:feature -- RT-07
node --test tests/integration/RT-07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
