# D00-F06 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/core/src and packages/contracts/src` | Pinned input produces identical reason codes in Node and the browser adapter. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `snapshot` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F06.test.mjs` to implement | Importing DOM, cloud SDK or model packages into the core fails the boundary test.  |
| Integration | [Scenario](fixtures/integration.json) | Freeze input with missing site. Run the identical JSON through the domain package under Node and the Studio adapter with different wall clocks. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Compare normalized outcome, reason order and number of committed mutations. Do not attach a UI dependency to the pure package. |
| Independent | Second observer | Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. Replay a saved fixture from a clean process without network. |

```sh
npm run cases -- D00-F06
npm run test:feature -- D00-F06
node --test tests/integration/D00-F06.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F06.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
