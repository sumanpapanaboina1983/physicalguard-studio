# D00-F07 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F007-01 | TS-F007-01 | Visitors A and B can mutate separate candidates and reset only their own. | Inspect scoped store and audit after two concurrent browser sessions. |
| AC-F007-02 | TS-F007-02 | Foreign record IDs, expired cookies and forged reviewer fields grant no data or decision. | Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. |
| AC-F007-03 | TS-F007-03 | Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data. | Mint two guest scopes. Submit A’s candidate under B’s cookie and add reviewer=true to the payload. |
| AC-F007-04 | TS-F007-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F007-05 | TS-F007-05 | Verify a single shell, visible workspace and source indicator. Back restores the old selection only in the same generation. Deny and record no success. Use A with an expired cookie and expect 401. A new guest session cannot inherit A’s data. | Open the welcome screen in an isolated context. Use Explore and visit all six existing hashes. Re-enter with the guide and then reset. |
| AC-F007-06 | TS-F007-06 | Drop private projections immediately. Recreate a guest namespace only after user confirmation and never automatically replay a previous write. | Observe the same operation in two browser contexts. Confirm the foreign response reveals neither ownership nor the existence of the record. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F07-C01 | session=valid, owner=same, reviewerClaim=false | http=200, writes=1 |
| D00-F07-C02 | session=expired, owner=same, reviewerClaim=false | http=401, writes=0 |
| D00-F07-C03 | session=valid, owner=foreign, reviewerClaim=false | http=404, writes=0 |
| D00-F07-C04 | session=valid, owner=same, reviewerClaim=true | http=403, writes=0 |

For this matrix, exercise a permitted scoped draft update. Reject injected reviewer fields, foreign records and expired sessions. Require approved origin and CSRF protection for cookie writes. Rotate on reset, invalidate outstanding tokens and apply identical checks to replay, export and direct API calls. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
