# PG-29 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F062-01 | TS-F062-01 | A slower compliant variant can remain feasible while a faster violating one is excluded. | Recompute the feasible set directly from mandatory constraints and inspect exclusions. |
| AC-F062-02 | TS-F062-02 | Incomparable or incomplete coverage prevents ranking and never implies approval. | Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. |
| AC-F062-03 | TS-F062-03 | Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner. | Compare a 3-second violating variant to a 6-second compliant one with identical coverage, then omit one mandatory observation. |
| AC-F062-04 | TS-F062-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F062-05 | TS-F062-05 | Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible. Only the compliant variant qualifies for ranking in the first pair. Incomplete comparisons display reasons and no preferred winner. | Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case. |
| AC-F062-06 | TS-F062-06 | Withhold the recommendation and link the missing measurements for each affected variant. | Remove one mandatory case from the fastest alternative. Verify the comparison becomes unavailable instead of promoting a partly measured candidate. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-29-C01 | fastCompliant=true, slowCompliant=true, comparable=true | choice=fast |
| PG-29-C02 | fastCompliant=false, slowCompliant=true, comparable=true | choice=slow |
| PG-29-C03 | fastCompliant=true, slowCompliant=false, comparable=true | choice=fast |
| PG-29-C04 | fastCompliant=false, slowCompliant=false, comparable=true | choice=none |
| PG-29-C05 | fastCompliant=true, slowCompliant=true, comparable=false | choice=unavailable |

Eliminate violating variants before optimizing time or cost. In the matrix both meet measurement requirements and fast takes 3 s versus 6 s for slow. Only compliance and comparability vary. Display feasible alternatives, metric tradeoffs and excluded reasons. A suggested option opens a separate review and cannot issue approval. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
