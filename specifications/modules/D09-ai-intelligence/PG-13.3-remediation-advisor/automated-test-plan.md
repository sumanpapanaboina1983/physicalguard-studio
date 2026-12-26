# PG-13.3 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/RemediationDraft.ts` | Suggested CTRL-03 change identifies RT-1 and RT-2 and opens a reviewable draft. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `impactId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-13.3.test.mjs` to implement | A suggestion to waive mandatory evidence is rejected before any state mutation.  |
| Integration | [Scenario](fixtures/integration.json) | Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks. Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. |
| Independent | Second observer | Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. Verify published policy digest and authorization rows stay unchanged after suggestion. |

```sh
npm run cases -- PG-13.3
npm run test:feature -- PG-13.3
node --test tests/integration/PG-13.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-13.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
