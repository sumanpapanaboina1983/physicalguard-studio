# PG-13.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/GroundedAnswer.ts` | Why held returns the missing mandatory evidence and exact relevant record links. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `question` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-13.1.test.mjs` to implement | Unsupported question, invented citation or cross-scope context yields no unsupported recommendation.  |
| Integration | [Scenario](fixtures/integration.json) | Ask why v2 is held with only RT-2 missing. Inject a response citing nonexistent EV-999. Retry with the correct linked record. Discard the fabricated citation. Correct explanation must link the actual missing requirement. Verify identical gate fingerprint before and after both requests. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. |
| Independent | Second observer | Substitute EV-999 for a valid citation and then request another workspace. Compare authorization fingerprint and inspect the drawer for leaked content. Review each assertion against a frozen record bundle and an independent answer key. |

```sh
npm run cases -- PG-13.1
npm run test:feature -- PG-13.1
node --test tests/integration/PG-13.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-13.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
