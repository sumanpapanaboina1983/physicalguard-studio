# PG-15 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/PackLoader.ts` | Selecting the new pack exposes its separate assumptions and coverage. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `version` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-15.test.mjs` to implement | Missing asset rights or incompatible schema rejects the pack before activation.  |
| Integration | [Scenario](fixtures/integration.json) | Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. Run the original warehouse golden case before and after pack import. |

```sh
npm run cases -- PG-15
npm run test:feature -- PG-15
node --test tests/integration/PG-15.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-15.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
