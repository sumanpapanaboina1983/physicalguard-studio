# PG-14 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/machines/src/ChangeAdapter.ts` | Repeated event ID and identical payload produce one candidate and one impact assessment. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `source` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-14.test.mjs` to implement | Conflicting reuse of an ID or stale source version is rejected and quarantined.  |
| Integration | [Scenario](fixtures/integration.json) | Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. |
| Independent | Second observer | Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. |

```sh
npm run cases -- PG-14
npm run test:feature -- PG-14
node --test tests/integration/PG-14.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-14.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
