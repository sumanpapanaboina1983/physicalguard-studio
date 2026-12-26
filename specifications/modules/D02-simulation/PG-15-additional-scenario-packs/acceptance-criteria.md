# PG-15 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F025-01 | TS-F025-01 | Selecting the new pack exposes its separate assumptions and coverage. | Run the original warehouse golden case before and after pack import. |
| AC-F025-02 | TS-F025-02 | Missing asset rights or incompatible schema rejects the pack before activation. | Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. |
| AC-F025-03 | TS-F025-03 | Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests. | Use a pack with names colliding with the base scenario, first without rights metadata and then with namespaced IDs and permission records. |
| AC-F025-04 | TS-F025-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F025-05 | TS-F025-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Reject incomplete pack atomically. Activate the repaired version in its own namespace. Remove it and compare base registry digests. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F025-06 | TS-F025-06 | Delete the temporary namespace, list missing rights or assets and leave the previous pack pointer in force. | Activate a pack under a namespace, start a pinned experiment, disable the pack and verify base fixtures and old run replay remain available. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-15-C01 | schemaMajor=1, rights=true, uniqueIds=true | activate=true, reason=clear |
| PG-15-C02 | schemaMajor=2, rights=true, uniqueIds=true | activate=false, reason=version |
| PG-15-C03 | schemaMajor=1, rights=false, uniqueIds=true | activate=false, reason=rights |
| PG-15-C04 | schemaMajor=1, rights=true, uniqueIds=false | activate=false, reason=collision |

Stage a namespaced scenario index, capability assumptions and expected observations. Verify references and avoid ID collisions with the base catalog. Activate through a single catalog pointer update. Preserve in-flight pinned runs when a newer pack activates or is removed. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
