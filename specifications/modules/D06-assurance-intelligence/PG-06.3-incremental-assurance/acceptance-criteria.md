# PG-06.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F054-01 | TS-F054-01 | Unrelated edits retain proven inputs and produce the same gate requirements as cold recomputation. | Run independent cold traversal across permuted change sequences and compare decision reasons. |
| AC-F054-02 | TS-F054-02 | Unknown dependency, mismatched version or corrupted cache forces full computation or hold. | Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. |
| AC-F054-03 | TS-F054-03 | Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility. | Compute a cold assessment, change a single component, then calculate incremental and uncached results. Corrupt one dependency version in cache. |
| AC-F054-04 | TS-F054-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F054-05 | TS-F054-05 | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. Sorted required cases and reason sets match the cold calculation. Corruption forces recomputation or hold with no stale eligibility. | Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard. |
| AC-F054-06 | TS-F054-06 | Invalidate derived entries, use the cold path and investigate every missing required test before enabling reuse. | Run the same change sequence with and without a cache. Modify an evidence expiry without changing the controller, then corrupt a dependency digest. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-06.3-C01 | cacheMatches=true, coverageKnown=true, coldAvailable=true | path=incremental, canUseCache=true |
| PG-06.3-C02 | cacheMatches=false, coverageKnown=true, coldAvailable=true | path=cold, canUseCache=false |
| PG-06.3-C03 | cacheMatches=true, coverageKnown=false, coldAvailable=true | path=cold, canUseCache=false |
| PG-06.3-C04 | cacheMatches=false, coverageKnown=false, coldAvailable=false | path=hold, canUseCache=false |

Recompute the transitive affected closure, reuse only proven independent nodes and union mandatory invariants. Coverage uncertainty forces an exhaustive evaluation. If the cold path is unavailable return hold. Compare incremental and cold outcomes in verification and disable reuse on disagreement. A cold run cannot cure missing proof by itself. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
