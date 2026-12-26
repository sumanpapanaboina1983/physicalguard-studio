# D01-F07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views.js with apps/bridge for new integrations` | A held candidate increases held count while fleet count stays two. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `scope` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F07.test.mjs` to implement | Outdated refresh or reset cannot repopulate stale counts.  |
| Integration | [Scenario](fixtures/integration.json) | Start with two active identities. Fork Atlas twice in disposable scopes and deliver an older summary after the current one. Count identities once per workspace. Cross-check held configurations from the scoped assessment list and suppress stale summary updates. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. |
| Independent | Second observer | Open a held card during a fork then change filters. Compare the visible total to independently counted IDs at that revision. Reconcile filtered cards with scoped record counts at the same revision. |

```sh
npm run cases -- D01-F07
npm run test:feature -- D01-F07
node --test tests/integration/D01-F07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
