# RT-03 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/runtime/src/DeviationDetector.ts` | Offsets 1.49, 1.50, 1.51 and 1.60 create one finding at 1.51. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `offsetM` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/RT-03.test.mjs` to implement | A telemetry gap is unknown and cannot close a prior finding.  |
| Integration | [Scenario](fixtures/integration.json) | Stream offsets 1.49, 1.50, 1.51 and 1.60 m against a strict 1.50 m threshold, then omit the next sample. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. |
| Independent | Second observer | Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. Check the first threshold crossing against an independent sample table. |

```sh
npm run cases -- RT-03
npm run test:feature -- RT-03
node --test tests/integration/RT-03.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/RT-03.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
