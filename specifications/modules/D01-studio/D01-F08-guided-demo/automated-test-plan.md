# D01-F08 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views.js with apps/bridge for new integrations` | A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `session` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F08.test.mjs` to implement | Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval.  |
| Integration | [Scenario](fixtures/integration.json) | Start a fresh guide, attempt approval before RT-2, finish the required runs, confirm once and revisit the approval chapter. First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | The highlighted action must be reachable, with one instruction at a time. Replay the approval chapter without creating another decision. |
| Independent | Second observer | Complete the journey by keyboard in a fresh context, repeat through free exploration and compare candidate, run and approval counts across both paths. Observe a novice complete the journey without narration and compare audit entries. |

```sh
npm run cases -- D01-F08
npm run test:feature -- D01-F08
node --test tests/integration/D01-F08.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F08.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
