# PG-05.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F051-01 | TS-F051-01 | AS-04 shows bounded v1 observations and a v2 contradiction after discovery. | Check graph and list against the original test assertion and counterexample. |
| AC-F051-02 | TS-F051-02 | Missing predicate version or scope prevents use as support. Failed attempts never prove inability. | Attach an eligible v2 latch counterexample to AS-04 and then remove the predicate version in a draft. Compare historic v1 status and candidate uncertainty. |
| AC-F051-03 | TS-F051-03 | Display the three bounded observations without generalizing inability. Show v2 contradiction, scope, source frame and the review task. | Record three unsuccessful v1 attempts at RS-1. Add one linked v2 observation of opening under the same scenario. |
| AC-F051-04 | TS-F051-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F051-05 | TS-F051-05 | Match graph IDs to the accessible list. Describe the edge direction and invalidation reason in text. Preserve the selected scope. Display the three bounded observations without generalizing inability. Show v2 contradiction, scope, source frame and the review task. | Open Assurance, select AS-04, switch between affected and all, then follow a linked test and return by keyboard. |
| AC-F051-06 | TS-F051-06 | Exclude the assumption from sufficient support until a reviewed predicate and scope are available. | Attach an eligible v2 latch counterexample to AS-04 and then remove the predicate version in a draft. Compare historic v1 status and candidate uncertainty. Compare incremental results to an independently enumerated cold graph at 10, 100 and 1000 nodes. Include a diamond and invalid cycle. Require identical mandatory sets or an explicit hold. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-05.2-C01 | bound=true, attempts=3, counterexample=false | state=bounded |
| PG-05.2-C02 | bound=true, attempts=0, counterexample=false | state=untested |
| PG-05.2-C03 | bound=true, attempts=3, counterexample=true | state=contradicted |
| PG-05.2-C04 | bound=false, attempts=3, counterexample=false | state=unusable |

Evaluate each observation under its own context. Record unsuccessful v1 attempts as bounded historical evidence. For a candidate, a valid counterexample takes precedence over prior negative observations. Display contradiction and open revalidation work against affected configurations. Never turn repeated failure to open a latch into proof of permanent inability. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
