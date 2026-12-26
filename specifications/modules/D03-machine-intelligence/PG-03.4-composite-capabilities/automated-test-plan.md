# PG-03.4 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/CompositeMatcher.ts` | The same primitive list in both configurations can yield CAP-07 only for the observed complete chain. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `trace` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-03.4.test.mjs` to implement | Out-of-order, interrupted or cross-robot events cannot be combined into a finding.  |
| Integration | [Scenario](fixtures/integration.json) | Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. |
| Independent | Second observer | Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. Compare a positive trace to one with only the cargo removal event deleted. |

```sh
npm run cases -- PG-03.4
npm run test:feature -- PG-03.4
node --test tests/integration/PG-03.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-03.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
