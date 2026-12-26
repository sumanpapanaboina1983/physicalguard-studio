# PG-11.3 · test-first handoff

A local projection driver is included. It tests a small deterministic decision only. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/authorization/src/ValidityResolver.ts` | A record valid immediately before expiry is invalid exactly at expiry and history remains available. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `passportId` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-11.3.test.mjs` to implement | Restoring a control or changing filters cannot resurrect a revoked passport. Reproduce a lost CTRL-03 binding. Never infer current usability from an earlier approved flag alone. |
| Integration | [Scenario](fixtures/integration.json) | Use an injected clock at validUntil minus 1 ms, exactly validUntil and 1 ms later. Independently revoke an otherwise fresh record and restore CTRL-03. Only the first time is valid. Revocation stays effective across restoration. Loss of a required control must also block current use before expiry. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | The original references remain visible and identical. The distinct current-use check may deny. Do not mutate the printable body. |
| Independent | Second observer | Advance the exact clock through expiry, then remove CTRL-03 on another issued record. Revoke, restore the control and confirm historical bytes and current denial. Advance an independent test clock and compare historical record with use-time answers. |

```sh
npm run cases -- PG-11.3
npm run test:feature -- PG-11.3
node --test tests/integration/PG-11.3.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-11.3.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
