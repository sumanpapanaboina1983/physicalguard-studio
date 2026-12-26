# PG-02.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/ConfigurationService.ts` | Fork 3.8.1 to 4.2.0. Both versions open independently with no inherited authorization. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `machineId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-02.3.test.mjs` to implement | Concurrent stale parent edit yields a conflict and refresh path.  |
| Integration | [Scenario](fixtures/integration.json) | Send two different edits against head revision 7. After the first commits, submit the original request again with the same key. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. |
| Independent | Second observer | Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. Compare v1 snapshot, passport and floor binding before and after fork. |

```sh
npm run cases -- PG-02.3
npm run test:feature -- PG-02.3
node --test tests/integration/PG-02.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-02.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
