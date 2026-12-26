# D00-F07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/api/src/server.ts and adapters/persistence/src` | Visitors A and B can mutate separate candidates and reset only their own. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `seedVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F07.test.mjs` to implement | Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision.  |
| Integration | [Scenario](fixtures/integration.json) | Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. Inspect scoped store and audit after two concurrent browser sessions. |

```sh
npm run cases -- D00-F07
npm run test:feature -- D00-F07
node --test tests/integration/D00-F07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
