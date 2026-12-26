# PG-06.4 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/assurance/src/ApplicabilityChecker.ts` | A camera test with equal required inputs applies after an unrelated controller change. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `record` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-06.4.test.mjs` to implement | At validUntil or on a missing fingerprint the check fails closed even if the original test passed.  |
| Integration | [Scenario](fixtures/integration.json) | Use identical camera fingerprints at expiry minus 1 ms and at expiry. Repeat with missing fingerprint and a valid earlier timestamp. Only the first is applicable. Provide independent expiry and identity reasons and keep the original passed result visible in all three cases. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. |
| Independent | Second observer | Change a controller irrelevant to the camera test and then change the camera itself. Compare both answers to a manually enumerated dependency set. Hand-label a cross-product of same, changed, missing and expired dimensions. |

```sh
npm run cases -- PG-06.4
npm run test:feature -- PG-06.4
node --test tests/integration/PG-06.4.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-06.4.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
