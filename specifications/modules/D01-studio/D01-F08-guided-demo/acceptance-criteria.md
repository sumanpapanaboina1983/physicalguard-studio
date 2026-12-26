# D01-F08 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F017-01 | TS-F017-01 | A signed-out visitor completes upgrade, discovery, remediation, benchmark, review and Warehouse B challenge. | Observe a novice complete the journey without narration and compare audit entries. |
| AC-F017-02 | TS-F017-02 | Skipping ahead or replaying a chapter cannot issue evidence or duplicate approval. | Complete the journey by keyboard in a fresh context, repeat through free exploration and compare candidate, run and approval counts across both paths. |
| AC-F017-03 | TS-F017-03 | First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons. | Start a fresh guide, attempt approval before RT-2, finish the required runs, confirm once and revisit the approval chapter. |
| AC-F017-04 | TS-F017-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F017-05 | TS-F017-05 | The highlighted action must be reachable, with one instruction at a time. Replay the approval chapter without creating another decision. First attempt reports blockers. One new passport exists after revisiting. A normal navigation through the same actions yields the same gate reasons. | Launch the guided experience. Walk all chapters with Tab and Enter. Exit after the comparison and resume from normal navigation. |
| AC-F017-06 | TS-F017-06 | Return to the first unmet requirement with its action. Never insert evidence to advance a scripted step. | Complete the journey by keyboard in a fresh context, repeat through free exploration and compare candidate, run and approval counts across both paths. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F08-C01 | requested=review, completedChecks=false, approved=false | action=explainBlockers, issuesPassport=false |
| D01-F08-C02 | requested=review, completedChecks=true, approved=false | action=openReview, issuesPassport=false |
| D01-F08-C03 | requested=review, completedChecks=true, approved=true | action=showHistory, issuesPassport=false |
| D01-F08-C04 | requested=siteB, completedChecks=true, approved=true | action=checkScope, issuesPassport=false |

Add explicit pauses for first divergence, impact, benchmark and approval. Require a separate confirmation in the reviewer dialog. Chapter navigation alone has no authority. After approval offer the Warehouse B challenge, a safe reset and a link back to original evidence. Allow replay without resubmission. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
