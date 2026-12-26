# PG-09.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/TrustAssessment.ts` | A previously passing test can display expired for the current scope while history still reads passed. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `evidenceRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-09.2.test.mjs` to implement | Valid digest alone or client-supplied verdict cannot confer sufficient trust. Reproduce absent EV-104. PG.reuse must resolve every referenced record at use time. |
| Integration | [Scenario](fixtures/integration.json) | Take a valid-looking digest and change provenance from verified observer to browser fixture. Then remove EV-104 from a complete-looking set. Neither can count as trusted proof. Preserve raw record labels, distinguish untrusted source from missing record and show the relevant gate reason. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. |
| Independent | Second observer | Remove EV-104 after an eligible read then refresh directly. Replace a verified observation with an identical untrusted fixture and compare the distinct blockers. Compare dimension outcomes to a hand-authored evidence table and the raw source. |

```sh
npm run cases -- PG-09.2
npm run test:feature -- PG-09.2
node --test tests/integration/PG-09.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-09.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
