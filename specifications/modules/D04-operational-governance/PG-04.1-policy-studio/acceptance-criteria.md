# PG-04.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F035-01 | TS-F035-01 | Draft a controlled-stock rule and compare its preview without modifying the published version. | Compare persisted published version with the draft before and after cancel. |
| AC-F035-02 | TS-F035-02 | Invalid scope or empty action marks the field and prevents publishing. | Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. |
| AC-F035-03 | TS-F035-03 | Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication. | Create a draft blocking a controlled item with no action selected. Restore the action and compare with current production policy. |
| AC-F035-04 | TS-F035-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F035-05 | TS-F035-05 | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. Inline error clears when fixed. Preview reports one changed outcome. Published head remains unchanged until explicit version publication. | Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A. |
| AC-F035-06 | TS-F035-06 | Keep the draft editable and focus the invalid rule. Active policy continues unchanged. | Remove a required action, attempt publication, repair it and preview. Check the active policy revision after every click. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-04.1-C01 | site=A, action=retrieve, requiredControl=CTRL-03 | diagnostic=valid, publishable=true |
| PG-04.1-C02 | site=none, action=retrieve, requiredControl=CTRL-03 | diagnostic=site, publishable=false |
| PG-04.1-C03 | site=A, action=none, requiredControl=CTRL-03 | diagnostic=action, publishable=false |
| PG-04.1-C04 | site=A, action=retrieve, requiredControl=missing | diagnostic=control, publishable=false |

Validate required fields, supported operations, control existence and rule overlaps. Present field-level diagnostics and the effective scope in plain language. Store valid drafts with a base version. A valid draft is eligible for publication review only. Cancel restores the last persisted draft without changing the head. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
