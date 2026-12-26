# RT-02 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F042-01 | TS-F042-01 | A point two metres perpendicular to a lane produces a two metre offset. | Use hand-computed line, bend, endpoint and degenerate examples. |
| AC-F042-02 | TS-F042-02 | Zero-length segment or missing pose cannot report a false zero deviation. | Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. |
| AC-F042-03 | TS-F042-03 | Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor. | Use a lane from (0,0) to (4,0) in metres. Measure (2,2), then (7,4), then replace the lane with a single point. |
| AC-F042-04 | TS-F042-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F042-05 | TS-F042-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Expect distances 2 and 5 to the bounded segment. Degenerate lane returns unknown and supplies a reason to the monitor. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F042-06 | TS-F042-06 | Suppress deviation classification, identify the missing map frame or invalid route and wait for corrected geometry. | Use the three-four-five triangle beyond either end. A line-only implementation would incorrectly return four at the far endpoint. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-02-C01 | xM=2, yM=2, lengthM=4 | offsetM=2, state=valid |
| RT-02-C02 | xM=7, yM=4, lengthM=4 | offsetM=5, state=valid |
| RT-02-C03 | xM=-3, yM=4, lengthM=4 | offsetM=5, state=valid |
| RT-02-C04 | xM=2, yM=2, lengthM=0 | offsetM=-1, state=unknown |
| RT-02-C05 | xM=1, yM=0, lengthM=4 | offsetM=0, state=valid |

For endpoints A and B project P with t equal to dot(P−A,B−A) divided by squared segment length. Clamp t to zero through one. Measure distance to A plus t times B−A. Take the minimum finite distance, breaking ties by segment index. Return unknown for absent pose or no valid segment. Minus one is a test sentinel, never a real measurement. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
