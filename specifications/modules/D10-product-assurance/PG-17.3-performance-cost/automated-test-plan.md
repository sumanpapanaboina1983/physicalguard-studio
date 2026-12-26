# PG-17.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tests/performance` | Repeated bounded workload produces raw measurements, distribution and a dated service breakdown. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `build` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-17.3.test.mjs` to implement | Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate.  |
| Integration | [Scenario](fixtures/integration.json) | Use five warmups and 30 measured visits for a fixed route on one documented device. Remove the billing export in a second report. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. |
| Independent | Second observer | For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. Recalculate medians and totals from retained samples and dated billing view. |

```sh
npm run cases -- PG-17.3
npm run test:feature -- PG-17.3
node --test tests/integration/PG-17.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-17.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
