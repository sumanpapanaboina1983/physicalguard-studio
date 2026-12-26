# PG-07 · test-first handoff

The live driver is pending. The focused command must stay blocked until it can call real code. [Runner contract](../../../acceptance/v2-conformance.md)

| Layer | Target | Assertions |
|---|---|---|
| Unit | `packages/simulation/src/WarehouseModel.ts` | A parcel moves from the correct aisle to staging after a valid pick and place. Compare the decision with the reviewed table. |
| Invalid input | [Operation input](contracts/input.schema.json) | Remove `siteVersion` and inject an unknown key in separate cases. Reject malformed input before a domain mutation. |
| Regression | `tests/integration/PG-07.test.mjs` to implement | Crossing a boundary without observed grasp never marks stock delivered.  |
| Integration | [Scenario](fixtures/integration.json) | Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved. |
| Consumer | [Visual or operator checks](browser-visual-test-plan.md) | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. |
| Independent | Second observer | Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. Compare pose and contact log to a second geometric check independent of the renderer. |

```sh
npm run cases -- PG-07
npm run test:feature -- PG-07
node --test tests/integration/PG-07.test.mjs
```

The last file is an implementation target. The focused test at `tests/features/PG-07.test.mjs` already exists. It tests the probe only. Add tests for unexpected input, rollback and the actual consumer without replacing the probe. On failure capture the differing field, scoped input, environment, revision and trace, then rerun the exact case before widening regression.
