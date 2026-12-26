# D00-F09 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F009-01 | TS-F009-01 | At the last permitted unit exactly one call succeeds and later optional work is disabled. | Reconcile metered events with billing records, indicating lag and credits. |
| AC-F009-02 | TS-F009-02 | Unknown allowance or concurrent exhaustion denies paid paths without losing the local demo. | Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. |
| AC-F009-03 | TS-F009-03 | At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled. | Set a synthetic monthly allowance of 10 units with 9 spent. Race two one-unit reservations with distinct IDs. |
| AC-F009-04 | TS-F009-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F009-05 | TS-F009-05 | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. At most one reservation commits. Retrying the winner does not spend again. Confirm the local lab opens with the remote path disabled. | Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant. |
| AC-F009-06 | TS-F009-06 | Disable optional cloud work, retain uncertain reservations and reconcile actual provider usage before reopening. | Race two independent callers for the last unit, retry the winning key and reconcile a delayed provider receipt without double counting. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F09-C01 | known=true, limit=10, used=9, units=1 | decision=reserve, remaining=0 |
| D00-F09-C02 | known=true, limit=10, used=10, units=1 | decision=deny, remaining=0 |
| D00-F09-C03 | known=true, limit=10, used=8, units=3 | decision=deny, remaining=2 |
| D00-F09-C04 | known=false, limit=0, used=0, units=1 | decision=unknown, remaining=-1 |

Atomically reserve if used plus outstanding reservations plus requested units fit. Bind the reservation to an idempotency key and input digest. Reconcile settled and released units against usage data. Keep pending billing lag, currency and credits separate. Route denials to a labeled local path. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
