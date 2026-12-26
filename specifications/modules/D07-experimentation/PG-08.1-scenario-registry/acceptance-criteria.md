# PG-08.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F056-01 | TS-F056-01 | Search AS-04 and retrieve its controlled-access and contradiction cases with test versions. | Compare exported IDs with the reviewed scenario inventory and identify uncovered claims. |
| AC-F056-02 | TS-F056-02 | Duplicate scenario revision or missing required claim rejects catalog activation. | Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. |
| AC-F056-03 | TS-F056-03 | The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions. | Publish two versions of a controlled-access scenario, both referencing AS-04. Query the older pinned version then try adding it a second time. |
| AC-F056-04 | TS-F056-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F056-05 | TS-F056-05 | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. The historical query remains stable. Reject the duplicate. Current catalog lists the intended active version and all mandatory assumptions. | Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return. |
| AC-F056-06 | TS-F056-06 | Keep the active catalog unchanged and require a unique version for revised scenario content. | Query AS-04, attempt an unsupported duplicate and open an older revision. Verify the prior expected outcomes did not change. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-08.1-C01 | uniqueRevision=true, claims=1, predicates=2 | activate=true, reason=clear |
| PG-08.1-C02 | uniqueRevision=false, claims=1, predicates=1 | activate=false, reason=duplicate |
| PG-08.1-C03 | uniqueRevision=true, claims=0, predicates=2 | activate=false, reason=noClaim |
| PG-08.1-C04 | uniqueRevision=true, claims=1, predicates=0 | activate=false, reason=noPredicate |

Partition the starter catalog into 16 behavior and 20 governance cases. Assign actual claim and assertion links before using the starter descriptions for execution. Publish one immutable catalog revision plus an inverted claim index. Validate mandatory coverage before pointer movement, keeping previous suites resolvable. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
