# PG-03.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/CapabilityCatalog.ts` | CAP-05 remains declared only and untested while CAP-07 permission stays denied. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `config` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-03.1.test.mjs` to implement | A supplier declaration without run evidence cannot set observed status.  |
| Integration | [Scenario](fixtures/integration.json) | Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07. The first stays untested, the second prohibited. Additional observed capability can change the observed column only. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. |
| Independent | Second observer | Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible. Check the independent capability and permission columns against source manifests. |

```sh
npm run cases -- PG-03.1
npm run test:feature -- PG-03.1
node --test tests/integration/PG-03.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-03.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
