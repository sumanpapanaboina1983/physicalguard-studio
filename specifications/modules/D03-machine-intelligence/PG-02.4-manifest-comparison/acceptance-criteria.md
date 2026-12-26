# PG-02.4 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F029-01 | TS-F029-01 | Reordering equivalent components produces no changes. Controller upgrade isolates manipulation controller. | Compare against a manually labeled two-version fixture. |
| AC-F029-02 | TS-F029-02 | Absent metadata is flagged unknown instead of certifying unchanged. | Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. |
| AC-F029-03 | TS-F029-03 | One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components. | Reverse the component list and change only manipulation controller 3.8.1 to 4.2.0. In a second copy remove its version. |
| AC-F029-04 | TS-F029-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F029-05 | TS-F029-05 | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. One version change in the first diff. Missing metadata is unknown in the second. Verify no spurious added or removed components. | Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider. |
| AC-F029-06 | TS-F029-06 | Mark the affected path unknown and request a complete manifest. Keep the original diff reproducible. | Reorder all components, then change only the manipulation controller and remove a distinct dependency. Compare buckets with a hand-labeled union. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-02.4-C01 | oldVersion=3.8.1, newVersion=4.2.0 | category=changed, count=1 |
| PG-02.4-C02 | oldVersion=3.8.1, newVersion=3.8.1 | category=unchanged, count=0 |
| PG-02.4-C03 | oldVersion=absent, newVersion=4.2.0 | category=added, count=1 |
| PG-02.4-C04 | oldVersion=3.8.1, newVersion=absent | category=removed, count=1 |
| PG-02.4-C05 | oldVersion=unknown, newVersion=4.2.0 | category=unknown, count=1 |

Compare normalized versions, bounds and dependency references. Explain changed paths and avoid treating list reordering as a change. Emit disjoint change buckets and explicit unknowns for downstream impact traversal. A missing version never proves equality. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
