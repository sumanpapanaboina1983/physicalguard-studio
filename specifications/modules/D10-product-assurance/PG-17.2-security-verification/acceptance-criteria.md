# PG-17.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F077-01 | TS-F077-01 | Each visitor can read only their records and a reviewer can only approve an eligible exact scope. | Check direct scoped store counts and redacted access logs after attempted writes. |
| AC-F077-02 | TS-F077-02 | Cross-scope references, expired session and replayed approval cannot create decision or disclose records. | Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. |
| AC-F077-03 | TS-F077-03 | Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes. | Run a permission matrix over guest A, guest B and scoped reviewer using fresh, expired and replayed decisions in a local test tenant. |
| AC-F077-04 | TS-F077-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F077-05 | TS-F077-05 | Fail the job for missing or empty mandatory results. No internal pipeline screen belongs in the public app. Only the assigned reviewer and valid fingerprint can commit. Reject foreign lookups without subject data. Inspect redacted audit entries for forbidden successes. | Run the documented job in a disposable checkout and inspect its machine-readable report and artifact links from a separate account or profile when applicable. |
| AC-F077-06 | TS-F077-06 | Block promotion, protect diagnostic material and rerun both the denied and allowed paths after repair. | Repeat the expired and cross-workspace reads during reset, then verify the original valid session can access only its own remaining records. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-17.2-C01 | validSession=true, owner=true, reviewer=true, fresh=true | http=201, approvals=1 |
| PG-17.2-C02 | validSession=false, owner=true, reviewer=true, fresh=true | http=401, approvals=0 |
| PG-17.2-C03 | validSession=true, owner=false, reviewer=true, fresh=true | http=404, approvals=0 |
| PG-17.2-C04 | validSession=true, owner=true, reviewer=false, fresh=true | http=403, approvals=0 |
| PG-17.2-C05 | validSession=true, owner=true, reviewer=true, fresh=false | http=409, approvals=0 |

Exercise authenticated review, list, read, export and reset at the application boundary. This matrix projects the review action with valid reasons and acknowledgment. Read committed counts from an independent test connection and inspect redacted audit reasons. Any denied operation returning a foreign object or committing approval blocks release. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
