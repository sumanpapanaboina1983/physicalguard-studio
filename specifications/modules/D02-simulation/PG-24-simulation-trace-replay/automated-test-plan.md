# PG-24 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/TraceRecorder.ts` | Scrub to just before and after latch opening and obtain corresponding state in both renderers. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `runId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-24.test.mjs` to implement | Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. Stop replay at the recorded cutoff. Never send older stopped data to PG.evaluate to recreate a successful result. |
| Integration | [Scenario](fixtures/integration.json) | Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. |
| Independent | Second observer | Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Read stored terminal sequence, count controller calls during replay and compare evidence counts. |

```sh
npm run cases -- PG-24
npm run test:feature -- PG-24
node --test tests/integration/PG-24.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-24.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
