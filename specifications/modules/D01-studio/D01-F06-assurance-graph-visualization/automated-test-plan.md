# D01-F06 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views-trust.js with apps/bridge for new integrations` | Selecting AS-04 highlights CAP-07, CTRL-03 and RT-2 with matching list IDs. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshotId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F06.test.mjs` to implement | Unknown dependency has explicit text and a fallback action even if the graph fails.  |
| Integration | [Scenario](fixtures/integration.json) | Focus AS-04 from the required-tests list, toggle to all nodes and return by keyboard. Hide the canvas. The linked list still contains the same affected nodes, explanatory edges and link to RT-2. Focus returns to the source row. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. |
| Independent | Second observer | Compare AS-04 highlighted neighbors to the list, return from RT-2 and hide the canvas. Confirm focus and relationship direction remain intact. Compare keyboard traversal to the versioned edge list. |

```sh
npm run cases -- D01-F06
npm run test:feature -- D01-F06
node --test tests/integration/D01-F06.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F06.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
