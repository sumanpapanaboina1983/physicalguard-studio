# D00-F01 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F001-01 | TS-F001-01 | One declared category and an assigned row per HC item produce a reviewable tracker. | Compare tracker manually with the current submission form. |
| AC-F001-02 | TS-F001-02 | Two tags or missing rights confirmation block sign-off. | Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count. |
| AC-F001-03 | TS-F001-03 | Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use. | Use the 11 HC rows with one declared category. Remove HC03 and duplicate HC02. |
| AC-F001-04 | TS-F001-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F001-05 | TS-F001-05 | Proof must match the stated revision. An inaccessible link stays pending. No extra Studio screen is needed. Report both IDs even if the count remains 11. Restore HC03 as pending and retain the blocker until a reviewer checks genuine use. | Review the local artifact from a clean checkout, then open any public links in a signed-out context appropriate to their audience. |
| AC-F001-06 | TS-F001-06 | Return changed controls to pending, archive the dated prior reading and recheck the live entry form. | Compare a five-person dry run with a six-person one, then change a valid category to an unlisted tag without changing the count. Capture one clean run and one retry with a second local namespace. Record attempted writes and target identity with identifiers removed. Paid operations remain disabled when the applicable plan is unknown. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D00-F01-C01 | teamSize=1, categories=1, rights=true | status=review, reason=clear |
| D00-F01-C02 | teamSize=5, categories=1, rights=true | status=review, reason=clear |
| D00-F01-C03 | teamSize=6, categories=1, rights=true | status=blocked, reason=team |
| D00-F01-C04 | teamSize=2, categories=2, rights=true | status=blocked, reason=category |
| D00-F01-C05 | teamSize=2, categories=1, rights=false | status=blocked, reason=rights |

Check the team size and the private rights attestation. Produce all blockers, display team, category, rights first in that order. Here review means this subset can proceed to human review. Run the existing preflight for evidence completeness separately. Keep HC11 pending through the pre-entry pass. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
