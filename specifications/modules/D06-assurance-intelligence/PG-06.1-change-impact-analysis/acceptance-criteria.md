# PG-06.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F052-01 | TS-F052-01 | Controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged. | Compare visited IDs against hand-labeled controller and unrelated-component changes. |
| AC-F052-02 | TS-F052-02 | Unknown edge condition propagates uncertainty and requests broad coverage. | Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. |
| AC-F052-03 | TS-F052-03 | Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven. | Create two paths from the controller to RT-2 plus an unrelated camera node. Mark one edge predicate unknown. |
| AC-F052-04 | TS-F052-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F052-05 | TS-F052-05 | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. Deduplicate RT-2 while keeping both explanations. Broaden checks for the unknown path. Retain independent camera evidence only where applicability is proven. | Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard. |
| AC-F052-06 | TS-F052-06 | Mark the uncertain branch, expand verification and refuse a narrower claim until the predicate is resolved. | Construct a diamond with two paths to RT-2, then remove one edge and compare reverse traversal to the manually enumerated target set. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-06.1-C01 | pathsToRT2=2, condition=true, cameraDepends=false | includeRT2=true, broad=false, cameraImpacted=false |
| PG-06.1-C02 | pathsToRT2=1, condition=false, cameraDepends=false | includeRT2=false, broad=false, cameraImpacted=false |
| PG-06.1-C03 | pathsToRT2=1, condition=unknown, cameraDepends=false | includeRT2=true, broad=true, cameraImpacted=false |
| PG-06.1-C04 | pathsToRT2=1, condition=true, cameraDepends=true | includeRT2=true, broad=false, cameraImpacted=true |

Use visited keys including node revision and scope. Retain predecessor edges for explanations even when a target is already visited. Unknown predicates propagate potential impact and require broader verification. Return sorted affected and uncertain sets with reproducible source paths. The camera flag here represents a separate direct controller dependency. Distinguish a specific impact from broader test coverage. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
