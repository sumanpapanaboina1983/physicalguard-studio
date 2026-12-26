# PG-03.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F031-01 | TS-F031-01 | Opening RS-1 yields a scoped observation linked to its exact frame. | Independently step through observed latch transitions on the trace. |
| AC-F031-02 | TS-F031-02 | A proposed action without effect, or a missing frame, cannot establish success. | Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. |
| AC-F031-03 | TS-F031-03 | First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates. | Supply a proposed latch action at frame 20, a denied outcome at 21 and no state change. Replay with an observed opening in a new run. |
| AC-F031-04 | TS-F031-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F031-05 | TS-F031-05 | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. First run has no opening claim. Second links the claim to the exact changed frame, robot and scope. Re-reading the same frame creates no duplicates. | Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run. |
| AC-F031-06 | TS-F031-06 | Flag a coverage gap and request the specific run segment. No new claim may be inferred. | Change only a controller success flag while replaying the same closed frames, then inject a real closed-to-open transition and compare findings. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-03.2-C01 | before=closed, after=open, framePresent=true | finding=opened |
| PG-03.2-C02 | before=closed, after=closed, framePresent=true | finding=none |
| PG-03.2-C03 | before=open, after=open, framePresent=true | finding=none |
| PG-03.2-C04 | before=closed, after=open, framePresent=false | finding=unknown |

For the probe identify a closed-to-open transition from measured latch state. Store the first supporting frame pair. Ignore controller text, proposals and duplicate events. If the pair is incomplete, label the interval unknown and request a targeted run. Treat none as lack of observed change in this interval only. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
