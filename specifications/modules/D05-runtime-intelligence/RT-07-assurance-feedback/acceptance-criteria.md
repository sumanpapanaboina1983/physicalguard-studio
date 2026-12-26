# RT-07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F047-01 | TS-F047-01 | A matching post-recovery M-001 trace resolves the route check while the finding remains in history. | Compare claim status with independent evidence times and scope tuple. |
| AC-F047-02 | TS-F047-02 | A previous run, unrelated robot, failed test or aborted replay cannot close it. | Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. |
| AC-F047-03 | TS-F047-03 | Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion. | Attach an M-001 pass from before the incident, a newer pass from another robot, then a fresh matching pass. |
| AC-F047-04 | TS-F047-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F047-05 | TS-F047-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Only the last resolves the follow-up. Timeline retains the adverse finding and references the verifying run, with no retroactive deletion. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F047-06 | TS-F047-06 | Keep the verification task open and offer the matched post-recovery route test. | Submit valid evidence for another robot and a pre-incident pass. Neither can resolve this task. Confirm an independently rerun assessment after a valid follow-up. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-07-C01 | sameRobot=true, afterRecovery=true, outcome=pass | resolved=true |
| RT-07-C02 | sameRobot=false, afterRecovery=true, outcome=pass | resolved=false |
| RT-07-C03 | sameRobot=true, afterRecovery=false, outcome=pass | resolved=false |
| RT-07-C04 | sameRobot=true, afterRecovery=true, outcome=fail | resolved=false |
| RT-07-C05 | sameRobot=true, afterRecovery=true, outcome=stopped | resolved=false |

Check provenance, route version, machine, operating context and complete assertion result. Match a pass only when all dependencies remain valid. Append a resolution link, preserve the original finding and trigger reassessment. Never directly restore a passport or approve a release. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
