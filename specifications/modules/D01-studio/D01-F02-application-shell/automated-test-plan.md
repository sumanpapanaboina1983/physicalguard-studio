# D01-F02 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views.js with apps/bridge for new integrations` | An evidence drill-down returns to the same version and selected row after Back. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `hash` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F02.test.mjs` to implement | An invalid deep link or expired scope offers safe restart without showing stale data.  |
| Integration | [Scenario](fixtures/integration.json) | Open EV-104 from the v2 comparison with a filter. Press Back twice, then Forward. Repeat after reset. Before reset restore the originating filter, focus and version. After reset offer the new session without redisplaying old details. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Deep-link to EV-104, press Back while a detail read is delayed, then Forward. A late reply must never overwrite the visible selection. Check URL, focus, selection and row count before and after return. |

```sh
npm run cases -- D01-F02
npm run test:feature -- D01-F02
node --test tests/integration/D01-F02.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F02.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
