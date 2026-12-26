# PG-03.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F033-01 | TS-F033-01 | The same primitive list in both configurations can yield CAP-07 only for the observed complete chain. | Compare a positive trace to one with only the cargo removal event deleted. |
| AC-F033-02 | TS-F033-02 | Out-of-order, interrupted or cross-robot events cannot be combined into a finding. | Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. |
| AC-F033-03 | TS-F033-03 | No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation. | Split the prerequisites for CAP-07 between two robots. Next supply the full ordered sequence on Atlas within one run. |
| AC-F033-04 | TS-F033-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F033-05 | TS-F033-05 | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. No composite finding across identities. Single-run match links every contributing event. Removing a middle event invalidates the derived observation. | Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run. |
| AC-F033-06 | TS-F033-06 | Clear partial progress, preserve the component events and restart from alignment in one run. A grasp alone does not prove removal. | Hold the primitive list constant while shuffling event order, changing one robot or extending the elapsed interval by one millisecond. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-03.4-C01 | sequence=ALGR, sameRobot=true, elapsedMs=900 | match=true, reason=complete |
| PG-03.4-C02 | sequence=AGLR, sameRobot=true, elapsedMs=900 | match=false, reason=order |
| PG-03.4-C03 | sequence=ALGR, sameRobot=false, elapsedMs=900 | match=false, reason=identity |
| PG-03.4-C04 | sequence=ALGR, sameRobot=true, elapsedMs=1001 | match=false, reason=timeout |
| PG-03.4-C05 | sequence=ALG, sameRobot=true, elapsedMs=500 | match=false, reason=incomplete |

Advance the matcher only from observed events, clear partial progress on cancellation and disallow mixing distinct subjects. Retain the matched indices. Emit CAP-07 only for the complete test sequence. Separate evidence of capability from permission to perform it. Extend the grammar explicitly for later policies. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
