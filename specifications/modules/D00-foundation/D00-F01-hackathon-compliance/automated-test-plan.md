# D00-F01 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `infrastructure/register.mjs and tools/readiness.mjs` | One declared category and an assigned row per HC item produce a reviewable tracker. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `ruleVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F01.test.mjs` to implement | Two tags or missing rights confirmation block sign-off.  |
| Integration | [Scenario](fixtures/integration.json) | Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02. Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. |
| Independent | Second observer | Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count. Compare tracker manually with the current submission form. |

```sh
npm run cases -- D00-F01
npm run test:feature -- D00-F01
node --test tests/integration/D00-F01.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F01.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
