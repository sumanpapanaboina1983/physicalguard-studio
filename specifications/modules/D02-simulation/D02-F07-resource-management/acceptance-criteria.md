# D02-F07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F024-01 | TS-F024-01 | Exhaust capacity, cancel one run and admit one waiting run exactly once. | Measure live worker count and retained buffers after repeated resets. |
| AC-F024-02 | TS-F024-02 | Worker crash marks run incomplete and releases its lease, never transfers state to the next run. | Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. |
| AC-F024-03 | TS-F024-03 | C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero. | Use two worker slots. Start A and B, queue C, kill B and deliver its final callback twice. |
| AC-F024-04 | TS-F024-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F024-05 | TS-F024-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. C acquires one slot, A keeps its state and peak active count stays at two. Terminating all work returns lease count to zero. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F024-06 | TS-F024-06 | Terminate the specific worker, reclaim its byte allocation once and admit the next eligible request. | Use a two-slot pool with a third waiting job. Deliver crash and timeout for the same holder and check the waiting job starts only once. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D02-F07-C01 | active=2, limit=2, event=request | after=2, queued=1 |
| D02-F07-C02 | active=1, limit=2, event=request | after=2, queued=0 |
| D02-F07-C03 | active=2, limit=2, event=release | after=1, queued=0 |
| D02-F07-C04 | active=2, limit=2, event=duplicateRelease | after=2, queued=0 |

Queue excess work in bounded FIFO order. A release tombstone prevents duplicate callbacks from decrementing active leases. The matrix starts with an empty queue. Kill a timed-out worker, mark the specific run incomplete and release buffers before admitting exactly one next job. Reset cancels all outstanding workspace leases. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
