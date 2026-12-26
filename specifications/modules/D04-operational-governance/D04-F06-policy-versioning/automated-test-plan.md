# D04-F06 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/policy/src/PolicyPublisher.ts` | Only a confirmed revision affects active decisions and history still shows previous rules. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `draftId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D04-F06.test.mjs` to implement | Concurrent publish against the same head succeeds once and returns one conflict.  |
| Integration | [Scenario](fixtures/integration.json) | Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. |
| Independent | Second observer | Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. Inspect transaction event count and replay the prior version independently. |

```sh
npm run cases -- D04-F06
npm run test:feature -- D04-F06
node --test tests/integration/D04-F06.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D04-F06.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
