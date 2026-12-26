# PG-17.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F078-01 | TS-F078-01 | Repeated bounded workload produces raw measurements, distribution and a dated service breakdown. | Recalculate medians and totals from retained samples and dated billing view. |
| AC-F078-02 | TS-F078-02 | Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate. | For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. |
| AC-F078-03 | TS-F078-03 | Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns. | Use five warmups and 30 measured visits for a fixed route on one documented device. Remove the billing export in a second report. |
| AC-F078-04 | TS-F078-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F078-05 | TS-F078-05 | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns. | Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant. |
| AC-F078-06 | TS-F078-06 | Label missing figures unmeasured, retain all raw observations and rerun the same workload on the pinned environment. | For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-17.3-C01 | samples=30, billing=true, workerLeaks=0 | status=measured, costKnown=true |
| PG-17.3-C02 | samples=29, billing=true, workerLeaks=0 | status=insufficient, costKnown=true |
| PG-17.3-C03 | samples=30, billing=false, workerLeaks=0 | status=partial, costKnown=false |
| PG-17.3-C04 | samples=30, billing=true, workerLeaks=1 | status=failed, costKnown=true |

Preserve raw failures, elapsed milliseconds, peak workers, cleanup counts and asset bytes. Compute p50 and nearest-rank p95 per platform without mixing runs. Reconcile dated provider usage, credits and currency by service. Missing billing remains unknown. A leaked worker fails this check regardless of speed. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
