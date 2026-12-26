# PG-14 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F034-01 | TS-F034-01 | Repeated event ID and identical payload produce one candidate and one impact assessment. | Compare CLI and UI outputs on a fixed manifest pair and verify retry counts. |
| AC-F034-02 | TS-F034-02 | Conflicting reuse of an ID or stale source version is rejected and quarantined. | Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. |
| AC-F034-03 | TS-F034-03 | One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace. | Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently. |
| AC-F034-04 | TS-F034-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F034-05 | TS-F034-05 | Verify heading, component version, selection and the baseline indicator against the manifest. The slider changes presentation only. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace. | Open Machines, switch baseline and candidate, select the manipulation controller and adjust the existing exploded-parts slider. |
| AC-F034-06 | TS-F034-06 | Quarantine the changed payload and show its source reference to a reviewer. Never reuse a conflicting event key. | Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts. Record import and comparison time on 10 and 100 components with reordered input. Repeating a read must yield the same canonical IDs and no new candidate. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-14-C01 | seen=false, sameDigest=true, currentBase=true | action=create, newCandidates=1 |
| PG-14-C02 | seen=true, sameDigest=true, currentBase=false | action=replay, newCandidates=0 |
| PG-14-C03 | seen=true, sameDigest=false, currentBase=true | action=quarantine, newCandidates=0 |
| PG-14-C04 | seen=false, sameDigest=true, currentBase=false | action=stale, newCandidates=0 |

Look up a receipt by source and event before reading the current head. Return the existing candidate for equal content and quarantine conflicting reuse. For new events compare the expected base, fork once and enqueue one idempotent impact computation. Persist errors for explicit reconciliation, never auto-activate. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
