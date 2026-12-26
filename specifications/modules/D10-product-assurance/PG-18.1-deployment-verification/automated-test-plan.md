# PG-18.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tests/deployment and infrastructure/aws` | Public URL resolves to submitted revision with interactive demo and functioning scoped persistence. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `url` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-18.1.test.mjs` to implement | Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200.  |
| Integration | [Scenario](fixtures/integration.json) | Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. |
| Independent | Second observer | Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. Repeat from an independent network and inspect application build stamp. |

```sh
npm run cases -- PG-18.1
npm run test:feature -- PG-18.1
node --test tests/integration/PG-18.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-18.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
