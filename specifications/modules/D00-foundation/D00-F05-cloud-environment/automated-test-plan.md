# D00-F05 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `infrastructure/aws and tools/build.mjs` | A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `commit` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/D00-F05.test.mjs` to implement | A host without trusted transaction support blocks authorization rollout even when static hosting works.  |
| Integration | [Scenario](fixtures/integration.json) | Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. |
| Independent | Second observer | Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out. Reopen from another network and compare returned build ID with deployment logs. |

```sh
npm run cases -- D00-F05
npm run test:feature -- D00-F05
node --test tests/integration/D00-F05.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/D00-F05.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
