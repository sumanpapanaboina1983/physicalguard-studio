# PG-18.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F080-01 | TS-F080-01 | Public URL resolves to submitted revision with interactive demo and functioning scoped persistence. | Repeat from an independent network and inspect application build stamp. |
| AC-F080-02 | TS-F080-02 | Password gate, sleeping unavailable backend or missing worker asset blocks ship even if HTTP returns 200. | Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. |
| AC-F080-03 | TS-F080-03 | Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment. | Use a clean signed-out profile on the public candidate. Load a worker, persist a scoped run, reload, then test a controlled preview with its worker asset omitted. |
| AC-F080-04 | TS-F080-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F080-05 | TS-F080-05 | No secrets, resource identifiers or raw operational logs appear in the Studio. Record exact build, environment and observed state privately. Verify exact submitted revision and stored run. Reject the broken preview even when the root returns 200. Do not disrupt the public deployment. | Capture one operator workflow with a successful receipt and another with an unavailable dependency. Inspect the existing user-facing fallback where relevant. |
| AC-F080-06 | TS-F080-06 | Escalate the failed URL, check backend readiness and restore the approved revision before retesting in a new profile. | Check the candidate from an independent network and repeat the cold-start flow after inactivity. Confirm rendered source labeling as well as asset responses. Rerun on an independent checkout or clean profile. Retain commit, environment, counts, failure traces and unknowns. No mandatory assertion may be skipped silently. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-18.1-C01 | publicAccess=true, correctBuild=true, worker=true, scopedRead=true | ship=true, reason=clear |
| PG-18.1-C02 | publicAccess=false, correctBuild=true, worker=true, scopedRead=true | ship=false, reason=access |
| PG-18.1-C03 | publicAccess=true, correctBuild=false, worker=true, scopedRead=true | ship=false, reason=revision |
| PG-18.1-C04 | publicAccess=true, correctBuild=true, worker=false, scopedRead=true | ship=false, reason=asset |
| PG-18.1-C05 | publicAccess=true, correctBuild=true, worker=true, scopedRead=false | ship=false, reason=backend |

Run a bounded simulation and verify a scoped write after reload and isolation in a second fresh session. A successful HTML response alone has no release value. Exercise failure and rollback on a controlled preview only. If the public revision regresses retain incident evidence and repeat checks against the restored deployment. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
