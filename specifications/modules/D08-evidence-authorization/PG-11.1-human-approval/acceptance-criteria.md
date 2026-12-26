# PG-11.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F066-01 | TS-F066-01 | A fictional reviewer explicitly acknowledges restrictions and can approve once or reject with reason. | Race two writes on separate connections and independently count committed decisions. |
| AC-F066-02 | TS-F066-02 | Change a dependency between opening and confirming. Reject the stale fingerprint without issuing a decision. | Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. |
| AC-F066-03 | TS-F066-03 | A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency. | Two tabs open the same eligible fingerprint. Change a control before confirming tab A. Refresh tab B and reject with a reason. |
| AC-F066-04 | TS-F066-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F066-05 | TS-F066-05 | The stale action shows a conflict, focus returns to the reason and no new passport appears. Cancellation is distinct from rejection. A receives stale conflict. B can reject only against a fresh reviewable state. Neither path produces an approved passport. Repeat valid approval with one key to test idempotency. | Open Evidence, review restrictions and acknowledge. Change the basis in a peer session before confirming and reopen the review. |
| AC-F066-06 | TS-F066-06 | Clear the acknowledgment, return a conflict and show the changed prerequisites before another decision. | Pause at confirmation, change the policy from a second connection and resume. Check zero approvals, refresh the review and force a concurrent double-click. Race two clients on the same reviewed basis and inject an expiry at the exact cutoff. Count duplicate decisions, leaked records and stale approvals. Each must remain zero. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-11.1-C01 | authorized=true, current=true, eligible=true, choice=approve | http=201, issued=true |
| PG-11.1-C02 | authorized=true, current=false, eligible=true, choice=approve | http=409, issued=false |
| PG-11.1-C03 | authorized=false, current=true, eligible=true, choice=approve | http=403, issued=false |
| PG-11.1-C04 | authorized=true, current=true, eligible=false, choice=approve | http=409, issued=false |
| PG-11.1-C05 | authorized=true, current=true, eligible=true, choice=reject | http=201, issued=false |

Lock the assessment and affected heads in stable order. Recompute eligibility using the authoritative clock and compare the current fingerprint under the same transaction. Commit one decision, approval-only immutable issuance snapshot and audit atomically. A rejection is a decision without a passport. A matching retry reads the existing receipt. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
