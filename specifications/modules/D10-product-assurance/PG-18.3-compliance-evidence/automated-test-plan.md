# PG-18.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `infrastructure/register.mjs and specifications/hackathon` | Each required row has a verified owner, timestamp, revision and accessible artifact. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `requirement` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-18.3.test.mjs` to implement | Missing usage proof, stale deployment URL or exposed credential blocks readiness.  |
| Integration | [Scenario](fixtures/integration.json) | Give the reviewer a register with installation proof copied into the usage row and a preview link from a different revision. Reject both mismatches. Replace with revision-matched distinct evidence, open in the intended audience context and record reviewer and timestamp. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. |
| Independent | Second observer | Replace a usage link with the installation anchor and point deployment proof at a stale revision. Ensure both discrepancies remain visible after fixing only one. Have a second reader open every public artifact without owner access. |

```sh
npm run cases -- PG-18.3
npm run test:feature -- PG-18.3
node --test tests/integration/PG-18.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-18.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
