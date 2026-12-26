# PG-02.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F026-01 | TS-F026-01 | Searching Atlas returns one machine with v1 active even after candidate creation. | Count distinct machines in storage and compare filtered result. |
| AC-F026-02 | TS-F026-02 | Duplicate external ID in the same scope returns conflict with no second row. | Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. |
| AC-F026-03 | TS-F026-03 | One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child. | Register Atlas twice under the same external ID in A. Reuse that ID in B and fork a candidate in A. |
| AC-F026-04 | TS-F026-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F026-05 | TS-F026-05 | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. One conflict in A. Separate scoped identity in B. Search in A returns the original machine with the candidate as a child. | Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider. |
| AC-F026-06 | TS-F026-06 | Open the existing authorized machine and offer a configuration fork. Do not silently attach or overwrite records. | Race two registrations for one external ID, then fork the winner and query search, inspector and fleet totals independently. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-02.1-C01 | existingScope=A, requestScope=A, fork=false | created=false, physicalCount=1 |
| PG-02.1-C02 | existingScope=A, requestScope=B, fork=false | created=true, physicalCount=1 |
| PG-02.1-C03 | existingScope=none, requestScope=A, fork=false | created=true, physicalCount=1 |
| PG-02.1-C04 | existingScope=A, requestScope=A, fork=true | created=false, physicalCount=1 |

For registration insert under a composite uniqueness key and return a conflict on duplicate. A fork creates a child configuration under the same machine. Search by name and ID with a stable sort and cursor. The projected physical count is within requestScope, even when another workspace uses the same external label. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
