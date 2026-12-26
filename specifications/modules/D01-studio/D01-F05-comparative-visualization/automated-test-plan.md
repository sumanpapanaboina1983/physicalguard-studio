# D01-F05 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `apps/studio/js/views-lab.js with apps/bridge for new integrations` | At 1280×800 the latch difference and policy verdict are readable above the fold. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `leftRun` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D01-F05.test.mjs` to implement | Unequal seed or site discloses confounding variables. Timestamp jitter alone never creates discovery.  |
| Integration | [Scenario](fixtures/integration.json) | Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. Compare visible first difference with independently labeled event IDs. |

```sh
npm run cases -- D01-F05
npm run test:feature -- D01-F05
node --test tests/integration/D01-F05.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D01-F05.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
