# PG-09.1 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/EvidenceRepository.ts` | Replay and duplicate ingestion reference the same evidence, a genuinely new run creates a new ID. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `runId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-09.1.test.mjs` to implement | A conflicting payload under an existing ID is rejected without changing recorded bytes.  |
| Integration | [Scenario](fixtures/integration.json) | Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. |
| Independent | Second observer | Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. Rebuild the evidence list from raw trace receipts and compare IDs and original results. |

```sh
npm run cases -- PG-09.1
npm run test:feature -- PG-09.1
node --test tests/integration/PG-09.1.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-09.1.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
