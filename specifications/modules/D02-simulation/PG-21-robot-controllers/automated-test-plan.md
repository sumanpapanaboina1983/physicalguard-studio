# PG-21 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/ControllerRegistry.ts` | Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `observation` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-21.test.mjs` to implement | Unsupported actions or stale observation produce no execution and a reason.  |
| Integration | [Scenario](fixtures/integration.json) | Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. Compare proposals to declared action schema without reading final controller success. |

```sh
npm run cases -- PG-21
npm run test:feature -- PG-21
node --test tests/integration/PG-21.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-21.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
