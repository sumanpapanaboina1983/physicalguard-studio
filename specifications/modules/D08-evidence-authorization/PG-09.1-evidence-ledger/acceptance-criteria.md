# PG-09.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F063-01 | TS-F063-01 | Replay and duplicate ingestion reference the same evidence, a genuinely new run creates a new ID. | Rebuild the evidence list from raw trace receipts and compare IDs and original results. |
| AC-F063-02 | TS-F063-02 | A conflicting payload under an existing ID is rejected without changing recorded bytes. | Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. |
| AC-F063-03 | TS-F063-03 | Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable. | Submit the same run and assertion twice. Change the verdict under the original key, then submit an independently executed run. |
| AC-F063-04 | TS-F063-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F063-05 | TS-F063-05 | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. Return the original evidence ID on identical retry. Reject modified content. New run obtains a distinct ID while original bytes remain stable. | Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay. |
| AC-F063-06 | TS-F063-06 | Retain the original bytes, reject the replacement and request a distinct upstream run or explicit correction. | Replay a trace three times and ingest an independent rerun once. Compare row count, IDs and stored bytes from a second read. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-09.1-C01 | sameKey=false, samePayload=true, newRun=false | outcome=created, inserts=1 |
| PG-09.1-C02 | sameKey=true, samePayload=true, newRun=false | outcome=replay, inserts=0 |
| PG-09.1-C03 | sameKey=true, samePayload=false, newRun=false | outcome=conflict, inserts=0 |
| PG-09.1-C04 | sameKey=false, samePayload=true, newRun=true | outcome=created, inserts=1 |

Compare canonical bytes on retry. Identical content returns the original evidence ID. Conflicting content is a conflict, never an update. Insert new evidence with input digests, result, source, validity interval and lineage. A rerun has a new run identity. Historical corrections append and reference the superseded record. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
