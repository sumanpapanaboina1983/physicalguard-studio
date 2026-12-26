# PG-28 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/advisory/src/LearnedAdapter.ts` | A fixed observation produces a supported action within documented numeric tolerance with model provenance. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `modelRef` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-28.test.mjs` to implement | Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback.  |
| Integration | [Scenario](fixtures/integration.json) | Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. Compare output to a trusted reference tensor and confirm no direct dispatch. |

```sh
npm run cases -- PG-28
npm run test:feature -- PG-28
node --test tests/integration/PG-28.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-28.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
