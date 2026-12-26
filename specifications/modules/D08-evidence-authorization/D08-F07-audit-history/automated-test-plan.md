# D08-F07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/AuditJournal.ts` | An upgrade, validation and reviewer action can be reconstructed in order after reload. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `transaction` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D08-F07.test.mjs` to implement | Rolled-back operation has no success event. Retry or replay cannot duplicate a decision.  |
| Integration | [Scenario](fixtures/integration.json) | Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Ordered IDs, subject and reason match the journal. The current page excludes foreign records and raw payloads. |
| Independent | Second observer | Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. Reconcile committed entity changes and audit sequence on separate reads. |

```sh
npm run cases -- D08-F07
npm run test:feature -- D08-F07
node --test tests/integration/D08-F07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D08-F07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
