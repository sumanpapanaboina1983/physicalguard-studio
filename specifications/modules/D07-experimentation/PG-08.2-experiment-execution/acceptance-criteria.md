# PG-08.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F057-01 | TS-F057-01 | Complete one behavior case and one governance case with independent trace links. | Reconcile requested IDs against completed, failed and cancelled jobs. |
| AC-F057-02 | TS-F057-02 | Cancelling mid-suite preserves finished evidence and excludes pending items from passes. | Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. |
| AC-F057-03 | TS-F057-03 | One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID. | Queue a behavior case and a governance case. Finish the first, interrupt the second and reconnect the viewer. |
| AC-F057-04 | TS-F057-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F057-05 | TS-F057-05 | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. One terminal result and one unfinished case. Overall incomplete. No pass inferred for interrupted work. Retry under a new run ID. | Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return. |
| AC-F057-06 | TS-F057-06 | Keep completed case receipts, list missing IDs and create a new bounded attempt for unresolved work. | Interrupt a mixed suite after the first completed job. Reconnect and reconcile every requested ID including unstarted and aborted cases. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-08.2-C01 | requested=2, passed=2, failed=0, stopped=0 | status=passed, incomplete=0 |
| PG-08.2-C02 | requested=2, passed=1, failed=1, stopped=0 | status=failed, incomplete=0 |
| PG-08.2-C03 | requested=2, passed=1, failed=0, stopped=1 | status=incomplete, incomplete=1 |
| PG-08.2-C04 | requested=3, passed=1, failed=0, stopped=0 | status=incomplete, incomplete=2 |

Assign scoped jobs with time limits and collect independent evaluations keyed by case ID. Preserve completed results on cancellation. Reject unexpected IDs and conflicting duplicate evaluations. Reconcile requested versus final IDs. For the projection incomplete counts every non-pass/non-fail, including stopped jobs. Surface known failures even when another job is incomplete. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
