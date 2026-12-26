# PG-04.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F036-01 | TS-F036-01 | Standard stock in authorized A allows, controlled stock without separate authority denies and missing site holds. | Run hand-authored truth table in both rule orders without importing evaluator code. |
| AC-F036-02 | TS-F036-02 | Overlapping allow cannot defeat matching deny. Absent control yields no permit. | Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. |
| AC-F036-03 | TS-F036-03 | Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects. | Match a broad allow and a controlled-stock deny in both orders. Remove the site. Finally use ordinary stock with all mandatory controls. |
| AC-F036-04 | TS-F036-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F036-05 | TS-F036-05 | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. Deny both overlapping cases. Missing required context holds. Ordinary retrieval permits under the allowed rule. Compare reasons and zero decision side effects. | Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A. |
| AC-F036-06 | TS-F036-06 | Hold the request, expose missing facts and evaluate a new complete request before allowing any action. | Permute matching permit and denial rules and compare all outcomes. Remove context, then restore only the required control. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-04.2-C01 | siteKnown=true, permitMatch=true, denyMatch=false, controlReady=true | decision=allow, reason=permit |
| PG-04.2-C02 | siteKnown=true, permitMatch=true, denyMatch=true, controlReady=true | decision=deny, reason=explicit |
| PG-04.2-C03 | siteKnown=false, permitMatch=true, denyMatch=false, controlReady=true | decision=hold, reason=context |
| PG-04.2-C04 | siteKnown=true, permitMatch=true, denyMatch=false, controlReady=false | decision=hold, reason=control |
| PG-04.2-C05 | siteKnown=true, permitMatch=false, denyMatch=false, controlReady=true | decision=deny, reason=default |

Evaluate rule matches without dependence on declaration order. In a known scope an explicit deny wins, no permit means default deny, a missing mandatory control holds an otherwise permitted action. Return ordered rule IDs and missing prerequisites with the decision. Dispatch only on explicit allow after a separate fresh enforcement check. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
