# D01-F01 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/css/tokens.css and apps/studio/js/ui.js with apps/bridge for new integrations` | Held, eligible and approved remain distinct without color at 200% zoom. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `status` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F01.test.mjs` to implement | A missing font must not hide labels or shift an action outside its panel.  |
| Integration | [Scenario](fixtures/integration.json) | Load a held, eligible and approved chip at 200% with remote fonts blocked and a grayscale screenshot. Read three unique text labels in the accessibility tree. Tab to each linked action and confirm focus remains visible without horizontal page scroll. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Compare the same four states in grayscale at 390 and 1280 widths with network fonts unavailable. Traverse controls with visible focus. Compare computed styles and original mission capture with network fonts blocked. |

```sh
npm run cases -- D01-F01
npm run test:feature -- D01-F01
node --test tests/integration/D01-F01.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F01.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
