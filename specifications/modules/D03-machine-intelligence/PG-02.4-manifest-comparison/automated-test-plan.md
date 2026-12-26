# PG-02.4 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/ManifestDiff.ts` | Reordering equivalent components produces no changes. Controller upgrade isolates manipulation controller. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `baseRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-02.4.test.mjs` to implement | Absent metadata is flagged unknown instead of certifying unchanged.  |
| Integration | [Scenario](fixtures/integration.json) | Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. |
| Independent | Second observer | Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. Compare against a manually labeled two-version fixture. |

```sh
npm run cases -- PG-02.4
npm run test:feature -- PG-02.4
node --test tests/integration/PG-02.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-02.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
