# RT-06 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F046-01 | TS-F046-01 | Recovery closes the operational episode with a pending verification task. | Read incident history after a new mission and ensure original records persist. |
| AC-F046-02 | TS-F046-02 | A second mission or a replay cannot dismiss the original task. | Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. |
| AC-F046-03 | TS-F046-03 | Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status. | Open two incidents on separate missions. Recover the first and replay its recovery event in the second viewer. |
| AC-F046-04 | TS-F046-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F046-05 | TS-F046-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Close only the first operational episode. Exactly one route-verification task remains for it. Second episode retains its original status. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F046-06 | TS-F046-06 | Refresh the episode timeline, resolve duplicate event IDs and retry only an uncommitted transition. | Open a separate episode on a second machine and replay the first recovery twice. Check task count and preserved independent episode state. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-06-C01 | stage=open, event=pauseAck | next=paused, tasksAdded=0 |
| RT-06-C02 | stage=paused, event=recovered | next=closed, tasksAdded=1 |
| RT-06-C03 | stage=closed, event=recovered | next=closed, tasksAdded=0 |
| RT-06-C04 | stage=open, event=unrelated | next=open, tasksAdded=0 |

Append ordered event and update stage under an expected revision. In this example acknowledged pause changes workflow stage only. Distinguish measured stationarity in the timeline. Close operational work only after observed recovery. Create one independent route-check task and leave assurance open until RT-07 validates it. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
