# RT-04 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F044-01 | TS-F044-01 | Approve pause and verify reviewer identity and proposal timestamp before dispatch. | Compare event order with the expected state machine and audit actor. |
| AC-F044-02 | TS-F044-02 | Rejected or expired pause creates no authorization. Edge stop remains an independent event. | Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. |
| AC-F044-03 | TS-F044-03 | Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent. | Review the same pause at one millisecond before expiry and exactly at expiry in separate sessions. Reject another proposal with a reason. |
| AC-F044-04 | TS-F044-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F044-05 | TS-F044-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Only the first can produce a valid authorization. The others preserve decision and time with no dispatch token. Local protective action remains independent. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F044-06 | TS-F044-06 | Close the old decision opportunity, refresh the incident and create a new proposal if still appropriate. | Advance the fake clock from one millisecond before expiration to equality between dialog open and confirm. Confirm no valid authorization survives. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-04-C01 | choice=accept, nowMs=99, expiresMs=100, reviewer=true | decision=approved, dispatchable=true |
| RT-04-C02 | choice=accept, nowMs=100, expiresMs=100, reviewer=true | decision=expired, dispatchable=false |
| RT-04-C03 | choice=reject, nowMs=80, expiresMs=100, reviewer=true | decision=rejected, dispatchable=false |
| RT-04-C04 | choice=accept, nowMs=80, expiresMs=100, reviewer=false | decision=forbidden, dispatchable=false |

Check reviewer permission, proposal revision and authoritative clock. Record rejection or a single scoped approval. Proposal acceptance itself does not send a command. Recheck validity in RT-05. Local protective stops remain independent events and cannot be suppressed by a rejection. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
