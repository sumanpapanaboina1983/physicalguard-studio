# PG-27 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/PlannerAdapter.ts` | A supported model proposal drives a simulated action only after enforcement and produces a provenance trace. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `observation` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-27.test.mjs` to implement | Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action.  |
| Integration | [Scenario](fixtures/integration.json) | Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. Compare proposal, validated policy receipt and actual virtual actuator log. |

```sh
npm run cases -- PG-27
npm run test:feature -- PG-27
node --test tests/integration/PG-27.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-27.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
