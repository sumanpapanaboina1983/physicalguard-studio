# PG-03.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F032-01 | TS-F032-01 | Changing a payload bound is classified separately from a newly observed behavior. | Compare changed set to labeled equal-scope and mixed-site examples. |
| AC-F032-02 | TS-F032-02 | A version string alone or incomparable environment never proves a capability gain. | Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable. |
| AC-F032-03 | TS-F032-03 | Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability. | Compare 2 kg and 3 kg supported payloads under matched conditions. Repeat after changing site as well. |
| AC-F032-04 | TS-F032-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F032-05 | TS-F032-05 | Verify declaration, observation and policy as text in distinct columns. Returning restores the same capability row. Report a bound change only in the matched run. Cross-site comparison identifies the confound and cannot independently assert a new capability. | Open the capabilities section under Machines. Toggle both configurations and follow the first observation link back to its run. |
| AC-F032-06 | TS-F032-06 | Display changed context dimensions and schedule matched observations before asserting a behavior gain. | Compare the same 2 kg to 3 kg observation under equivalent conditions, then change only the site. Confirm expanded becomes incomparable. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-03.3-C01 | oldKg=2, newKg=3, sameScope=true | change=expanded |
| PG-03.3-C02 | oldKg=3, newKg=2, sameScope=true | change=narrowed |
| PG-03.3-C03 | oldKg=2, newKg=2, sameScope=true | change=unchanged |
| PG-03.3-C04 | oldKg=2, newKg=3, sameScope=false | change=incomparable |

Classify newly observed actions, expanded bounds, narrowed bounds and lost observation coverage separately. Normalize payload units before comparing intervals. Route material changes to impact analysis with the old and new observation references. Do not infer capability from a version string. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
