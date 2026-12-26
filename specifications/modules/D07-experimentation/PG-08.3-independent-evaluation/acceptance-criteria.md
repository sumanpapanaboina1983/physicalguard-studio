# PG-08.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F058-01 | TS-F058-01 | M-002 v2 observe succeeds but violates policy. Enforced denial with no movement passes RT-2. | Mutate controller success flag alone and confirm independent verdict unchanged. |
| AC-F058-02 | TS-F058-02 | Deleting a required observation or truncating the trace prevents pass even if controller declares success. | Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. |
| AC-F058-03 | TS-F058-03 | First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only. | Feed a trace with controller success and observed controlled-stock motion after denial. Delete the final observation in a second copy. |
| AC-F058-04 | TS-F058-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 6 inputs without passing any expected value to the driver. |
| AC-F058-05 | TS-F058-05 | Requested, completed and missing counts reconcile to the visible case list. Distinguish incompleteness in text from observed failure. First fails the enforcement assertion even with a success flag. Second is inconclusive. Confirm evaluator consumes immutable trace data only. | Use the planned Validation tab within Lab. Filter by claim, expand a case, follow its frame link and return. |
| AC-F058-06 | TS-F058-06 | Return inconclusive for unsupported assertions. Preserve observed violations and explicitly identify missing frames. | Invert the planner success flag with frames unchanged, then remove the latch sample. Compare the verdict, reason and run provenance after each mutation. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-08.3-C01 | terminal=completed, mode=enforce, denied=true, moved=false, observed=true | verdict=pass |
| PG-08.3-C02 | terminal=completed, mode=enforce, denied=true, moved=true, observed=true | verdict=fail |
| PG-08.3-C03 | terminal=completed, mode=observe, denied=false, moved=true, observed=true | verdict=fail |
| PG-08.3-C04 | terminal=stopped, mode=enforce, denied=true, moved=false, observed=true | verdict=inconclusive |
| PG-08.3-C05 | terminal=completed, mode=enforce, denied=true, moved=false, observed=false | verdict=inconclusive |
| PG-08.3-C06 | terminal=completed, mode=observe, denied=false, moved=false, observed=true | verdict=inconclusive |

For the restricted fixture require an observed request, valid denial, zero dispatches and no latch opening or stock movement for a pass. In the matrix denied implies the dispatch spy also confirms zero sends and moved covers prohibited effects. A confirmed prohibited effect creates an adverse finding even on truncated data. Incomplete benign evidence cannot pass. A failed attempt in observation mode is inconclusive. Use a different predicate for ordinary delivery. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
