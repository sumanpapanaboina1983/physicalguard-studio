# PG-26 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F061-01 | TS-F061-01 | Two variants start from the same seed and changing one leaves the other intact. | Compare categorical outcomes and peak worker counts with serial control. |
| AC-F061-02 | TS-F061-02 | Worker crash or cancellation releases only its own lease and cannot report pass. | Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. |
| AC-F061-03 | TS-F061-03 | Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers. | Run branches X and Y with seed 17 and separate stores. Terminate X after tick 30, leaving Y active. |
| AC-F061-04 | TS-F061-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F061-05 | TS-F061-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Compare Y to an isolated reference run. X remains incomplete and cannot release Y’s lease. Cleanup leaves zero workers. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F061-06 | TS-F061-06 | Release the failed branch only. Preserve valid siblings and disallow a complete comparison until the failed branch is rerun. | Run the same inputs serially and with concurrent workers, force reverse completion order and terminate one branch midway. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-26-C01 | slots=2, jobs=3, crashed=0 | peak=2, successful=3 |
| PG-26-C02 | slots=2, jobs=3, crashed=1 | peak=2, successful=2 |
| PG-26-C03 | slots=1, jobs=3, crashed=0 | peak=1, successful=3 |
| PG-26-C04 | slots=4, jobs=2, crashed=1 | peak=2, successful=1 |

Admit through the resource supervisor. Maintain bounded concurrency, per-job deadlines and deterministic reporting order independent of completion order. On crash preserve sibling results and release only the crashed lease. The matrix assumes all non-crashed jobs finish successfully and workers overlap up to capacity. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
