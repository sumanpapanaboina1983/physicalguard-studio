# PG-05.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F050-01 | TS-F050-01 | Selecting controller shows the complete chain to a release with source IDs. | Compare forward and reverse reachability with a manually enumerated graph. |
| AC-F050-02 | TS-F050-02 | Reject dangling edges, incompatible types and unsupported dependency cycles. | Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. |
| AC-F050-03 | TS-F050-03 | Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list. | Build controller → AS-04 → RT-2 → decision. Add an edge from decision back to the controller in the dependency relation. |
| AC-F050-04 | TS-F050-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F050-05 | TS-F050-05 | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. Traversal visits each once. Reject the invalid cycle before commit. Confirm the existing valid path remains available through the linked list. | Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard. |
| AC-F050-06 | TS-F050-06 | Return the cycle path, preserve the previous graph and allow the author to repair the dependency. | Add a descriptive reference back to an earlier claim and a separate dependency cycle. Reject the dependency cycle while preserving safe traversal of descriptive links. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-05.1-C01 | endpoints=true, legalType=true, cycles=0 | publish=true, reason=clear |
| PG-05.1-C02 | endpoints=false, legalType=true, cycles=0 | publish=false, reason=dangling |
| PG-05.1-C03 | endpoints=true, legalType=false, cycles=0 | publish=false, reason=type |
| PG-05.1-C04 | endpoints=true, legalType=true, cycles=1 | publish=false, reason=cycle |

Resolve endpoint versions in scope and validate required dependency edges for cycles using an iterative traversal. Exclude descriptive cross-links from dependency ordering. Publish immutable forward and reverse adjacency lists sorted by stable ID. Preserve the previous graph on any rejected edge. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
