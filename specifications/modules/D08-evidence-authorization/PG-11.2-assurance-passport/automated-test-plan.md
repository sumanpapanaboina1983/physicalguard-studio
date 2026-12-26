# PG-11.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/PassportExporter.ts` | Rerunning a standard test after approval leaves original evidence IDs unchanged in exported history. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `id` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-11.2.test.mjs` to implement | Attempted use at Warehouse B is denied while the original Warehouse A record stays visible. Reproduce the changed evidence IDs after a rerun. Capture an as-issued snapshot exactly once. |
| Integration | [Scenario](fixtures/integration.json) | Issue the v2 passport using evidence set E. Capture canonical export. Repeat RT-1 with a new evidence ID and export the original passport again. Canonical record and E remain unchanged. Current applicability is separate. Warehouse B denial preserves the earlier A authorization history. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | The original references remain visible and identical. The distinct current-use check may deny. Do not mutate the printable body. |
| Independent | Second observer | Export approved v2, rerun RT-1 with a different evidence ID and compare original and later export bytes. Confirm use-time status is computed independently. Compare original and later as-issued JSON bytes, then query both site scopes. |

```sh
npm run cases -- PG-11.2
npm run test:feature -- PG-11.2
node --test tests/integration/PG-11.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-11.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
