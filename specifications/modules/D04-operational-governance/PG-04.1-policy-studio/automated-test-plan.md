# PG-04.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/RuleEditor.ts` | Draft a controlled-stock rule and compare its preview without modifying the published version. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `policyId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-04.1.test.mjs` to implement | Invalid scope or empty action marks the field and prevents publishing.  |
| Integration | [Scenario](fixtures/integration.json) | Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. |
| Independent | Second observer | Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. Compare persisted published version with the draft before and after cancel. |

```sh
npm run cases -- PG-04.1
npm run test:feature -- PG-04.1
node --test tests/integration/PG-04.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-04.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
