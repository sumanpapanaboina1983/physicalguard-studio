# PG-10.1 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/ReleaseGate.ts` | Valid reused evidence plus required passes and active CTRL-03 produce eligible with no approval event. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `candidateId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-10.1.test.mjs` to implement | Missing reused record, expired proof, stale policy, unknown requirement or unbound control forces hold.  |
| Integration | [Scenario](fixtures/integration.json) | Prepare a complete scoped set with RT-1, RT-2, required reuse and CTRL-03. Remove each prerequisite independently and repeat the assessment. Complete case returns eligible without issuing a passport. All single omissions hold with matching reason. Reordering records does not change verdict. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection. |
| Independent | Second observer | Remove each requirement in isolation then two together and compare with a cold independent recomputation. A complete suite must still hold if a required assumption is missing. Independently remove each prerequisite and compare cold and incremental gate decisions. |

```sh
npm run cases -- PG-10.1
npm run test:feature -- PG-10.1
node --test tests/integration/PG-10.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-10.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
