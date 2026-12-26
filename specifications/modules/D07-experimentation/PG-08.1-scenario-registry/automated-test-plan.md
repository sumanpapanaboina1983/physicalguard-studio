# PG-08.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/experiments/src/ScenarioCatalog.ts` | Search AS-04 and retrieve its controlled-access and contradiction cases with test versions. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `id` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-08.1.test.mjs` to implement | Duplicate scenario revision or missing required claim rejects catalog activation.  |
| Integration | [Scenario](fixtures/integration.json) | Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. |
| Independent | Second observer | Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. |

```sh
npm run cases -- PG-08.1
npm run test:feature -- PG-08.1
node --test tests/integration/PG-08.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-08.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
