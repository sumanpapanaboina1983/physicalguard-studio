# PG-23.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/EnforcementBoundary.ts` | CTRL-03 denies the latch command with zero stock movement while ordinary retrieval succeeds. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshot` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-23.2.test.mjs` to implement | Duplicate ID, missing context or control removed between plan and execute creates no further dispatch.  |
| Integration | [Scenario](fixtures/integration.json) | Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. |
| Independent | Second observer | Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. Compare independent actuator spy count with proposals and post-step state. |

```sh
npm run cases -- PG-23.2
npm run test:feature -- PG-23.2
node --test tests/integration/PG-23.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-23.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
