# D01-F04 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views.js with apps/bridge for new integrations` | Selecting Relay changes route and inspector without changing Atlas mission or counting v2 twice. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `machineId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F04.test.mjs` to implement | A missing sample displays unknown, never the previous robot value.  |
| Integration | [Scenario](fixtures/integration.json) | Select Atlas, then Relay. Deliver a delayed Atlas update after Relay becomes active. Remove the latest Relay pose. Map selection remains Relay. Inspector displays unavailable position and never copies Atlas values. Reconnecting Relay updates exactly its own marker. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. |
| Independent | Second observer | Rapidly alternate Atlas and Relay during an update, then unplug the selected sample stream. Match inspector values against the two source sequences. Read selected pose and timestamp against a separate per-robot trace. |

```sh
npm run cases -- D01-F04
npm run test:feature -- D01-F04
node --test tests/integration/D01-F04.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F04.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
