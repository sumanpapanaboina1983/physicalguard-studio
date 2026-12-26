# PG-03.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F030-01 | TS-F030-01 | CAP-05 remains declared only and untested while CAP-07 permission stays denied. | Check the independent capability and permission columns against source manifests. |
| AC-F030-02 | TS-F030-02 | A supplier declaration without run evidence cannot set observed status. | Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible. |
| AC-F030-03 | TS-F030-03 | The first stays untested, the second prohibited. Additional observed capability can change the observed column only. | Import a declaration for CAP-05 and link no trace. Supply a separate explicit prohibition for CAP-07. |
| AC-F030-04 | TS-F030-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F030-05 | TS-F030-05 | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. The first stays untested, the second prohibited. Additional observed capability can change the observed column only. | Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run. |
| AC-F030-06 | TS-F030-06 | Retain evidence of ability, disable permission-dependent actions and show which policy input must be resolved. | Observe a denied behavior in an isolated lab and refresh the machine panel. Permission must remain denied while the observation becomes visible. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-03.1-C01 | declared=true, observed=false, permission=deny | basis=declared, mayAct=false |
| PG-03.1-C02 | declared=false, observed=true, permission=deny | basis=observed, mayAct=false |
| PG-03.1-C03 | declared=true, observed=true, permission=unknown | basis=both, mayAct=false |
| PG-03.1-C04 | declared=true, observed=true, permission=allow | basis=both, mayAct=true |

Resolve permission for this scope with the current policy. In the matrix other prerequisites are satisfied and mayAct is the permission column only. Display origin, operating bounds, test coverage and permission side by side. Link each claim to the supporting record and never use this read model for dispatch. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
