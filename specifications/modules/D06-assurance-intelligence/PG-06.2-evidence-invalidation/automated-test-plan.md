# PG-06.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/DispositionIndex.ts` | EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `evidenceIds` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-06.2.test.mjs` to implement | Missing EV-104 cannot be marked reusable based on an existing fork.  |
| Integration | [Scenario](fixtures/integration.json) | Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. |
| Independent | Second observer | Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. Compare original evidence bytes and per-candidate reason lists after changes. |

```sh
npm run cases -- PG-06.2
npm run test:feature -- PG-06.2
node --test tests/integration/PG-06.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-06.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
