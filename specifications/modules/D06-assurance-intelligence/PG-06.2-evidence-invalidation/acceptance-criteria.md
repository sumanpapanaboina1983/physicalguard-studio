# PG-06.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F053-01 | TS-F053-01 | EV-101 depends on controller and goes stale for v2, while matching camera-only EV-104 can transfer. | Compare original evidence bytes and per-candidate reason lists after changes. |
| AC-F053-02 | TS-F053-02 | Missing EV-104 cannot be marked reusable based on an existing fork. | Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. |
| AC-F053-03 | TS-F053-03 | EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse. | Scope EV-101 to controller and EV-104 to camera. Change only controller, then remove EV-104 from the repository. |
| AC-F053-04 | TS-F053-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F053-05 | TS-F053-05 | Show historical result and current disposition separately. A removed or missing link must have a reason and recovery action. EV-101 is stale for v2. Camera is reusable only before removal. Historical ledger facts do not change. Missing proof blocks dependent reuse. | Open Evidence, choose EV-104, inspect its original source, change the target scope and return from replay. |
| AC-F053-06 | TS-F053-06 | Clear reuse for this target and request a replacement. Preserve the earlier historic assessment. | Delete EV-104 after the reuse index is built. Reload both gate and ledger to confirm missing proof is visible and approval cannot continue. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-06.2-C01 | exists=true, impacted=false, compatible=true | disposition=reusable |
| PG-06.2-C02 | exists=true, impacted=true, compatible=true | disposition=stale |
| PG-06.2-C03 | exists=false, impacted=false, compatible=true | disposition=missing |
| PG-06.2-C04 | exists=true, impacted=false, compatible=false | disposition=incompatible |

Evaluate impact and applicability for the target. Mark affected evidence stale, reject incompatible items and allow reuse only with explicit compatibility and sufficient trust. Emit reasoned per-target dispositions and collect required replacements. A stale candidate projection leaves the old decision and original test outcome unchanged. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
