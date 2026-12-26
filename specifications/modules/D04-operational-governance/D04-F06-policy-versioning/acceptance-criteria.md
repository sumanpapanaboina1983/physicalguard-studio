# D04-F06 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F040-01 | TS-F040-01 | Only a confirmed revision affects active decisions and history still shows previous rules. | Inspect transaction event count and replay the prior version independently. |
| AC-F040-02 | TS-F040-02 | Concurrent publish against the same head succeeds once and returns one conflict. | Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. |
| AC-F040-03 | TS-F040-03 | One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck. | Publish two drafts based on policy head 12 in parallel. Restore the older version through a new draft. |
| AC-F040-04 | TS-F040-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F040-05 | TS-F040-05 | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. One publish wins and one conflicts. Restoration appends a new revision, preserves history and forces dependent assessments to recheck. | Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A. |
| AC-F040-06 | TS-F040-06 | Compare the current published head to the draft. Rebase explicitly and review changed outcomes before resubmission. | Run two publishers against the same base revision. Require exactly one success and verify new assessments use the winning digest. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D04-F06-C01 | base=7, head=7, valid=true | outcome=published, nextHead=8 |
| D04-F06-C02 | base=7, head=8, valid=true | outcome=conflict, nextHead=8 |
| D04-F06-C03 | base=7, head=7, valid=false | outcome=invalid, nextHead=7 |
| D04-F06-C04 | base=8, head=8, valid=true | outcome=published, nextHead=9 |

Compare expected revision and create the new immutable rule bundle, head movement and audit event in one transaction. Invalidate cached assessments after commit. Provide a rollback action that republishes historical content as a fresh head. Keep existing run snapshots pinned to their original rules. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
