# D00-F03 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `package.json and tools/boundaries.mjs` | Clean checkout starts current welcome and runs the offline suite with no AWS profile. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `nodeVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F03.test.mjs` to implement | A second initialization must leave edited source intact.  |
| Integration | [Scenario](fixtures/integration.json) | Record the digest of js/twin.js. Change one comment locally. Run bootstrap twice in a disposable checkout. Neither pass replaces the comment. Compare counts of shell nodes and scripts against the original, then launch without AWS environment variables. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Start from paths containing spaces. Compare the original and edited working tree after a second initialization and exercise both welcome actions. Diff vendor bytes and count six original routes on clean clone. |

```sh
npm run cases -- D00-F03
npm run test:feature -- D00-F03
node --test tests/integration/D00-F03.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F03.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
