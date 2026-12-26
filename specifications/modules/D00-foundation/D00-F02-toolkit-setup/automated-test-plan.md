# D00-F02 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `specifications/hackathon/toolkit-usage-evidence.md` | A fresh Claude session discovers aws-amplify and its action links to an actual revision. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `cliVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F02.test.mjs` to implement | Installation alone or a screenshot with credentials cannot satisfy usage.  |
| Integration | [Scenario](fixtures/integration.json) | Give the reviewer an install transcript and a diff without an invocation. Add an invocation pointing to another commit. Both sets remain incomplete. Provide a sanitized invocation for the same change and have the reviewer reproduce skill discovery independently. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. |
| Independent | Second observer | Have another reader find the exact changed file using the recorded session. Repeat against the adjacent commit and require a mismatch. Match the preserved invocation to the repository diff and installation transcript. |

```sh
npm run cases -- D00-F02
npm run test:feature -- D00-F02
node --test tests/integration/D00-F02.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F02.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
