# PG-16 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F060-01 | TS-F060-01 | Identical comparable runs show counts, matched judgments and links to raw case results. | Recalculate set differences and timing medians from raw exports without selector logic. |
| AC-F060-02 | TS-F060-02 | Remove one mandatory affected ID to force failure even if both gates held. Empty reference shows N/A. | Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. |
| AC-F060-03 | TS-F060-03 | First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit. | Use four passing reference cases A–D. Mark B and D affected. Select B and D, then select B alone with the same gate. |
| AC-F060-04 | TS-F060-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F060-05 | TS-F060-05 | Show comparable input facts, raw counts, coverage mismatches and reasons for any suppressed percentage. Keep denominators visible. First yields 2 of 4 and 50% fewer selected cases on this synthetic input. Second reports D missing and suppresses reduction. Do not promote fixture ratios to measured benefit. | Open Lab, Validation, Benchmark. Inspect the frozen scope, both result columns and the details for one excluded or failed case. |
| AC-F060-06 | TS-F060-06 | Suppress reduction, link the missed IDs and correct the selector. Rerun both branches with identical verified inputs. | Force a missing affected passing case while both releases are held. Confirm the claim of reduction is suppressed despite identical gate status. Record completed, failed, cancelled and missing IDs per cohort. Run matched repetitions under the same snapshot. No benefit claim survives a missed affected case or missing denominator. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-16-C01 | fullCount=4, selectedCount=2, missed=0, sameGate=true | valid=true, reductionPct=50 |
| PG-16-C02 | fullCount=4, selectedCount=1, missed=1, sameGate=true | valid=false, reductionPct=-1 |
| PG-16-C03 | fullCount=4, selectedCount=2, missed=0, sameGate=false | valid=false, reductionPct=-1 |
| PG-16-C04 | fullCount=0, selectedCount=0, missed=0, sameGate=true | valid=false, reductionPct=-1 |
| PG-16-C05 | fullCount=4, selectedCount=4, missed=0, sameGate=true | valid=true, reductionPct=0 |

Use packages/experiments/compare.mjs to compare results, missed affected cases, missed failures and gate agreement. Also verify independent proof reuse correctness and invariants outside that helper. Calculate 100 times the count difference divided by the full count only when valid. The fixture uses minus one for suppressed output. Show unavailable in Studio. Never equate test-count reduction to time saved. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
