# PG-17.4 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `tests/visual and tests/accessibility` | All key actions remain reachable at 390 and 1280 widths with readable result labels. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `viewport` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-17.4.test.mjs` to implement | Clipping the decision action or dropping text alternatives fails review even with small image difference.  |
| Integration | [Scenario](fixtures/integration.json) | At 390×844 and 1280×800, navigate from guide to approval by keyboard. Repeat with reduced motion and no WebGL. Each visible result has text. Focus returns after cancel. Attach screenshots before and after. A hidden confirmation button fails despite a small pixel difference. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Clip the confirmation button in a disposable sample style and hide the status label. A small diff percentage must not hide either failure. Review each viewport and keyboard video manually with baseline IDs. |

```sh
npm run cases -- PG-17.4
npm run test:feature -- PG-17.4
node --test tests/integration/PG-17.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-17.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
