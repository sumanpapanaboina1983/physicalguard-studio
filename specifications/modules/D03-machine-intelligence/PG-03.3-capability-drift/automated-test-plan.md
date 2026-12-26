# PG-03.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/DriftClassifier.ts` | Changing a payload bound is classified separately from a newly observed behavior. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `old` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-03.3.test.mjs` to implement | A version string alone or incomparable environment never proves a capability gain.  |
| Integration | [Scenario](fixtures/integration.json) | Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well. Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. |
| Independent | Second observer | Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable. Compare changed set to labeled equal-scope and mixed-site examples. |

```sh
npm run cases -- PG-03.3
npm run test:feature -- PG-03.3
node --test tests/integration/PG-03.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-03.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
