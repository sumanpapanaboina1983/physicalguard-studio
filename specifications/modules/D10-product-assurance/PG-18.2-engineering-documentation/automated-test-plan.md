# PG-18.2 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `README.md and specifications/hackathon` | Another reader reproduces the local fixture and identifies where synthetic observations originate. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `revision` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-18.2.test.mjs` to implement | Missing license clearance, private dependency or secret in example blocks public release.  |
| Integration | [Scenario](fixtures/integration.json) | Have another person extract a clean archive with no profile, follow only README and identify the synthetic decision source. Record commands and observed welcome screen. Reader must distinguish offline checks from live proof and locate vendor notices before public release. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. |
| Independent | Second observer | Disable all local profiles and try the documented offline path from a directory with spaces. Compare every required asset to the redistribution inventory. Run commands from an empty directory and reconcile third-party assets with notices. |

```sh
npm run cases -- PG-18.2
npm run test:feature -- PG-18.2
node --test tests/integration/PG-18.2.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-18.2.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
