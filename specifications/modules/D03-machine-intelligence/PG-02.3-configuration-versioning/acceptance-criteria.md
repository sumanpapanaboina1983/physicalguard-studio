# PG-02.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F028-01 | TS-F028-01 | Fork 3.8.1 to 4.2.0. Both versions open independently with no inherited authorization. | Compare v1 snapshot, passport and floor binding before and after fork. |
| AC-F028-02 | TS-F028-02 | Concurrent stale parent edit yields a conflict and refresh path. | Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. |
| AC-F028-03 | TS-F028-03 | The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone. | Send two different edits against head revision 7. After the first commits, submit the original request again with the same key. |
| AC-F028-04 | TS-F028-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F028-05 | TS-F028-05 | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. The competing stale edit cannot overwrite the first. Identical retry returns the same child ID. Parent approval remains attached to the parent alone. | Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider. |
| AC-F028-06 | TS-F028-06 | Reopen the current parent and show changed fields. Require a fresh reviewed fork with a different operation key. | Submit concurrent edits to revision 7 then retry the winner after the head changes. Verify one child and no inherited site approval. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-02.3-C01 | expectedRevision=7, actualRevision=7, sameRequest=false | outcome=forked, created=1 |
| PG-02.3-C02 | expectedRevision=7, actualRevision=8, sameRequest=false | outcome=conflict, created=0 |
| PG-02.3-C03 | expectedRevision=7, actualRevision=8, sameRequest=true | outcome=replay, created=0 |
| PG-02.3-C04 | expectedRevision=8, actualRevision=8, sameRequest=false | outcome=forked, created=1 |

Lock the current branch head, validate allowed component changes and create an immutable child. Leave the active machine and original passport untouched. Link the new revision to its parent, mark review pending and produce one change event. Return a refresh option on a stale competitor. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
