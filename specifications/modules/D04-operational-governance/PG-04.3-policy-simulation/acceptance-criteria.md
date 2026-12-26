# PG-04.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F037-01 | TS-F037-01 | Switch from floor to experiment and see the scope precondition change with trace. | Compare decision trace to stored rule version and count mutations before and after. |
| AC-F037-02 | TS-F037-02 | Testing a hypothetical distinct authorization never binds a real control or issues approval. | Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. |
| AC-F037-03 | TS-F037-03 | Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed. | Test one candidate in test scope and floor scope. Toggle a hypothetical authorization on and off. Reload actual controls. |
| AC-F037-04 | TS-F037-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F037-05 | TS-F037-05 | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. Show the different matching predicates. Compare stored versions, passport count and control bindings before and after. No mutation is allowed. | Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A. |
| AC-F037-06 | TS-F037-06 | Reload the base version and clear hypothetical grants before showing an updated trace. | Change the hypothetical grant in Lab, switch to floor then inspect CTRL-03 and current decision fingerprint from another session. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-04.3-C01 | surface=floor, restricted=true, grant=false | preview=deny, writes=0 |
| PG-04.3-C02 | surface=lab, restricted=true, grant=false | preview=wouldDeny, writes=0 |
| PG-04.3-C03 | surface=floor, restricted=true, grant=true | preview=allow, writes=0 |
| PG-04.3-C04 | surface=floor, restricted=false, grant=false | preview=allow, writes=0 |

Apply the same policy evaluator and project both matched and unmatched conditions. In observation mode show what enforcement would have denied. Reset the hypothetical grant on scope change. Watermark results as preview. Never call publish, command, release or control binding operations. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
