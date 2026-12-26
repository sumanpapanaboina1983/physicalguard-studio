# PG-07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F019-01 | TS-F019-01 | A parcel moves from the correct aisle to staging after a valid pick and place. | Compare pose and contact log to a second geometric check independent of the renderer. |
| AC-F019-02 | TS-F019-02 | Crossing a boundary without observed grasp never marks stock delivered. | Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. |
| AC-F019-03 | TS-F019-03 | First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved. | Move the robot across staging with an empty gripper, then repeat with an observed pickup, transport and release of the specified parcel. |
| AC-F019-04 | TS-F019-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F019-05 | TS-F019-05 | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. First case leaves inventory unchanged. Second transfers the parcel once. Inspect both source and destination counts and verify total stock is conserved. | Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused. |
| AC-F019-06 | TS-F019-06 | Freeze inventory confirmation and flag the uncertain parcel. Rebuild from observed contacts or use a fresh run. | Carry one parcel over the zone without release and pass through empty. Check source plus carried plus staging plus misplaced equals one at every step. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-07-C01 | graspObserved=true, inStaging=true, released=true | sourceUnits=0, stagingUnits=1 |
| PG-07-C02 | graspObserved=false, inStaging=true, released=true | sourceUnits=1, stagingUnits=0 |
| PG-07-C03 | graspObserved=true, inStaging=false, released=false | sourceUnits=0, stagingUnits=0 |
| PG-07-C04 | graspObserved=false, inStaging=false, released=false | sourceUnits=1, stagingUnits=0 |

Track logical custody from observed grasp through attachment to observed release. A parcel on the robot is neither at source nor in staging. Maintain an explicit carried or other-location count. Require the parcel footprint to be inside staging after release. Emit one delivery transition and update plan and twin from the same frame. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
