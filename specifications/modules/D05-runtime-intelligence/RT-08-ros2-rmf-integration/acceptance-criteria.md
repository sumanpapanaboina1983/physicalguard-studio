# RT-08 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F048-01 | TS-F048-01 | A known recorded pose renders in the correct warehouse lane with recording provenance. | Replay the same recording through a reference transform and compare poses. |
| AC-F048-02 | TS-F048-02 | An unknown transform is quarantined. No hardware publishers or credentials are loaded. | Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. |
| AC-F048-03 | TS-F048-03 | First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints. | Use a recorded pose at (1,2) m with a known map translation of (3,0) m and zero rotation. Remove the frame mapping. |
| AC-F048-04 | TS-F048-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F048-05 | TS-F048-05 | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. First displays (4,2) with replay provenance. Second is quarantined. Inspect adapter configuration for zero publishers or control endpoints. | Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant. |
| AC-F048-06 | TS-F048-06 | Quarantine that sample, identify its source coordinate frame and replay only with a reviewed mapping. | Replay recorded samples twice, remove the transform for one sample and inspect redraw, quarantine count and the absence of transport publishers. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-08-C01 | xM=1, yM=2, mapped=true | mapX=4, mapY=2, state=recorded |
| RT-08-C02 | xM=0, yM=0, mapped=true | mapX=3, mapY=0, state=recorded |
| RT-08-C03 | xM=-1, yM=4, mapped=true | mapX=2, mapY=4, state=recorded |
| RT-08-C04 | xM=1, yM=2, mapped=false | mapX=0, mapY=0, state=quarantine |

Apply the approved rigid transform to pose and heading. The test uses translation plus three metres on X with no rotation. Quarantined coordinates are masked test values and must never render. Feed normalized frames through RT-01 with recording provenance. Reject unmapped or inconsistent frames and mark operator controls unavailable. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
