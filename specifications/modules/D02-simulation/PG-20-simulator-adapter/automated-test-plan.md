# PG-20 · test-first handoff

The connected driver calls MuJoCo for four slider cases. Extend the existing port with lifecycle controls and warehouse measurements. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/index.ts, adapters/simulation/src/index.ts and apps/bridge/worker.ts` | Two same-seed runs yield identical categorical events and poses within recorded tolerance. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshot` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-20.test.mjs` to implement | WASM load failure yields a labeled fallback or unavailable state without authoritative evidence.  |
| Integration | [Scenario](fixtures/integration.json) | Use seed 17, 20 ms steps and 100 ticks. Run once headless and once with rendering throttled. Then block the worker asset. Compare 2 seconds of simulated progression against recorded adapter tolerance. Require the same ordered events, explicit degraded source on failure and no active worker after disposal. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Compare seed 17 and two additional seeds against the free trajectory formula and measured stop contact. Block the worker import, retry and count remaining listeners. Compare worker event streams, peak memory and asset loading on Amplify preview. |

```sh
npm run cases -- PG-20
npm run test:feature -- PG-20
node --test tests/integration/PG-20.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-20.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.

[PG-20 physics protocol and ten additional checks](simulation-lifecycle.md)
