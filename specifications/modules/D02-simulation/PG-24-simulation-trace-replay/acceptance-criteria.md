# PG-24 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F023-01 | TS-F023-01 | Scrub to just before and after latch opening and obtain corresponding state in both renderers. | Read stored terminal sequence, count controller calls during replay and compare evidence counts. |
| AC-F023-02 | TS-F023-02 | Replay of stopped M-001 ends at cutoff and stays inconclusive without creating new evidence. | Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. |
| AC-F023-03 | TS-F023-03 | Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout. | Cut an M-001 recording before delivery. Seek beyond its final frame five times, then return to frame zero. |
| AC-F023-04 | TS-F023-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F023-05 | TS-F023-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Clamp to the cutoff. Show inconclusive in the timeline and result strip. Assert zero execution calls and unchanged evidence count throughout. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F023-06 | TS-F023-06 | Display the last contiguous point and an inconclusive outcome. Do not fill missing frames with scripted motion. | Run the existing interrupted replay regression. Seek repeatedly past the stop and inspect controller spy, evidence count and latest displayed event. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-24-C01 | terminal=completed, lastSeq=100, seekSeq=50 | visibleSeq=50, mayEvaluate=false, sends=0 |
| PG-24-C02 | terminal=stopped, lastSeq=37, seekSeq=80 | visibleSeq=37, mayEvaluate=false, sends=0 |
| PG-24-C03 | terminal=timeout, lastSeq=61, seekSeq=61 | visibleSeq=61, mayEvaluate=false, sends=0 |
| PG-24-C04 | terminal=completed, lastSeq=100, seekSeq=100 | visibleSeq=100, mayEvaluate=true, sends=0 |

Seek by binary search to the greatest observed index at or before the bounded cursor. Clamp future seeks. Only a complete terminal frame can display a completed evaluation, read from its stored result. Read stored event and pose tracks into both renderers. Never invoke PG.recordRun or execute the controller in replay. A truncated trace is inconclusive. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
