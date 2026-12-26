# D08-F07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F069-01 | TS-F069-01 | An upgrade, validation and reviewer action can be reconstructed in order after reload. | Reconcile committed entity changes and audit sequence on separate reads. |
| AC-F069-02 | TS-F069-02 | Rolled-back operation has no success event. Retry or replay cannot duplicate a decision. | Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. |
| AC-F069-03 | TS-F069-03 | Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps. | Commit a candidate, roll back a review and retry its successful replacement twice. Reload via a two-row audit cursor. |
| AC-F069-04 | TS-F069-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F069-05 | TS-F069-05 | Ordered IDs, subject and reason match the journal. The current page excludes foreign records and raw payloads. Chronological records reconstruct the committed changes once. No success for rollback. Page union equals the scoped full history without gaps. | In Evidence open the planned Activity tab, page through records and return from an entity deep link. |
| AC-F069-06 | TS-F069-06 | Roll back the associated business mutation, preserve the request key and retry through the complete transaction. | Force an audit write failure, retry after rollback, then page the journal while a second commit occurs. Check no missing or duplicated original records. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D08-F07-C01 | committed=true, duplicate=false, priorSeq=3 | eventsAdded=1, lastSeq=4 |
| D08-F07-C02 | committed=false, duplicate=false, priorSeq=3 | eventsAdded=0, lastSeq=3 |
| D08-F07-C03 | committed=true, duplicate=true, priorSeq=3 | eventsAdded=0, lastSeq=3 |
| D08-F07-C04 | committed=true, duplicate=false, priorSeq=0 | eventsAdded=1, lastSeq=1 |

Allocate a workspace-local sequence under a transaction lock. Rollback leaves no success event. Treat a repeated committed request as the same event and keep denied attempts in a separate diagnostic stream. Paginate by immutable sequence with a fixed high-water mark. Deep-link to the exact scoped version. Emit sanitized audit exports only to authorized readers. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
