# PG-02.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/MachineRegistry.ts` | Searching Atlas returns one machine with v1 active even after candidate creation. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `externalId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-02.1.test.mjs` to implement | Duplicate external ID in the same scope returns conflict with no second row.  |
| Integration | [Scenario](fixtures/integration.json) | Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. |
| Independent | Second observer | Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. Count distinct machines in storage and compare filtered result. |

```sh
npm run cases -- PG-02.1
npm run test:feature -- PG-02.1
node --test tests/integration/PG-02.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-02.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
