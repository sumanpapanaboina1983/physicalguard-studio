# D00-F04 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/api/src/main.ts and infrastructure/local` | Two isolated namespaces start with two machines and five seeded evidence items each. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `namespace` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F04.test.mjs` to implement | Resetting one workspace never deletes another workspace or cloud data.  |
| Integration | [Scenario](fixtures/integration.json) | Start guest A and guest B. Create a v2 run in A. Delay its last write, reset A, then deliver that write. Reject the old generation, preserve B byte for byte and show A the two seed machines with no v2 approval. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Force a reseed failure halfway through and inspect the old generation from a new client. Confirm a concurrent second namespace never changes. Read both scopes directly after restart and compare with seed manifest. |

```sh
npm run cases -- D00-F04
npm run test:feature -- D00-F04
node --test tests/integration/D00-F04.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F04.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
