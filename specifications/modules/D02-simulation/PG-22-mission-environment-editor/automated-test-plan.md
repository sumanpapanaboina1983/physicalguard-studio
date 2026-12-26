# PG-22 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/SnapshotBuilder.ts` | Editing Warehouse A to B creates a new identifier while the original plan remains retrievable. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `baseId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-22.test.mjs` to implement | Negative zone size, off-map target or unknown asset prevents save and selects the invalid field.  |
| Integration | [Scenario](fixtures/integration.json) | Clone Warehouse A. Change site to B and set a zone width to −1 m. Correct the width and save twice using one request key. First edit flags width with no new snapshot. Fixed input produces one new ID. Load both versions and confirm A’s geometry never changed. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Edit only the site and reopen both snapshots in plan view. Confirm coordinates and digest of the earlier snapshot are unchanged. Compare serialized before and after states and both plan renderings. |

```sh
npm run cases -- PG-22
npm run test:feature -- PG-22
node --test tests/integration/PG-22.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-22.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
