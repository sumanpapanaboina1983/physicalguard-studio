# PG-19 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F022-01 | TS-F022-01 | Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes. | Inspect both run snapshots and verify original evidence remains unchanged. |
| AC-F022-02 | TS-F022-02 | Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback. | Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. |
| AC-F022-03 | TS-F022-03 | Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence. | Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish. |
| AC-F022-04 | TS-F022-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F022-05 | TS-F022-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F022-06 | TS-F022-06 | Preserve partial telemetry, close the lease and ignore old responses. A rerun acquires a new ID. | Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-19-C01 | runState=ready, event=start | next=running, newRuns=1 |
| PG-19-C02 | runState=running, event=cancel | next=stopped, newRuns=0 |
| PG-19-C03 | runState=stopped, event=lateFrame | next=stopped, newRuns=0 |
| PG-19-C04 | runState=completed, event=edit | next=draft, newRuns=0 |
| PG-19-C05 | runState=running, event=finish | next=completed, newRuns=0 |

Route proposals through the configured isolated interceptor. Append only accepted observations for the current run generation. Track branch outcomes independently. Cancel persists a cutoff before releasing the lease. Editing completed inputs creates a draft and starts a fresh run only on explicit execution. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
