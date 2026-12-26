# PG-17.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F076-01 | TS-F076-01 | A fresh visitor completes the main journey and separate visitor still sees the baseline. | Re-run on a fresh checkout against independently fixed expected outcomes. |
| AC-F076-02 | TS-F076-02 | Dropping a required evidence link causes a failing assertion with a reproducible trace. | Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. |
| AC-F076-03 | TS-F076-03 | First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion. | Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture. |
| AC-F076-04 | TS-F076-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F076-05 | TS-F076-05 | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion. | Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable. |
| AC-F076-06 | TS-F076-06 | Preserve the trace and reproduce from a new profile. Never skip the failed chapter to make the suite green. | Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-17.1-C01 | complete=true, evidenceLinked=true, isolated=true | release=true, reason=clear |
| PG-17.1-C02 | complete=false, evidenceLinked=true, isolated=true | release=false, reason=incomplete |
| PG-17.1-C03 | complete=true, evidenceLinked=false, isolated=true | release=false, reason=trace |
| PG-17.1-C04 | complete=true, evidenceLinked=true, isolated=false | release=false, reason=isolation |

Assert every screen transition against a second observer, including prior-version stability, negative site challenge and the original peer workspace. Add J07 through J12 as their capabilities land. Fail the journey if a required link is missing or a UI label disagrees with the stored record. The release flag refers to this suite only. Keep explicit failures visible. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
