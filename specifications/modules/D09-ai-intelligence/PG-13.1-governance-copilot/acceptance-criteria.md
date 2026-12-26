# PG-13.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F070-01 | TS-F070-01 | Why held returns the missing mandatory evidence and exact relevant record links. | Review each assertion against a frozen record bundle and an independent answer key. |
| AC-F070-02 | TS-F070-02 | Unsupported question, invented citation or cross-scope context yields no unsupported recommendation. | Substitute EV-999 for a valid citation and then request another workspace. Compare authorization fingerprint and inspect the drawer for leaked content. |
| AC-F070-03 | TS-F070-03 | Discard the fabricated citation. Correct explanation must link the actual missing requirement. Verify identical gate fingerprint before and after both requests. | Ask why v2 is held with only RT-2 missing. Inject a response citing nonexistent EV-999. Retry with the correct linked record. |
| AC-F070-04 | TS-F070-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F070-05 | TS-F070-05 | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. Discard the fabricated citation. Correct explanation must link the actual missing requirement. Verify identical gate fingerprint before and after both requests. | Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace. |
| AC-F070-06 | TS-F070-06 | Suppress unsupported content. Offer the deterministic blocker list and scoped records when available. | Substitute EV-999 for a valid citation and then request another workspace. Compare authorization fingerprint and inspect the drawer for leaked content. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-13.1-C01 | authorized=true, grounded=true, modelAvailable=true | mode=explained, citations=1 |
| PG-13.1-C02 | authorized=true, grounded=false, modelAvailable=true | mode=abstain, citations=0 |
| PG-13.1-C03 | authorized=false, grounded=true, modelAvailable=true | mode=denied, citations=0 |
| PG-13.1-C04 | authorized=true, grounded=true, modelAvailable=false | mode=fallback, citations=1 |

Ask for bounded structured facts, unknowns and references. Validate every cited ID and its entitlement. For a held assessment derive factual blocker statements directly from stored reasons. If grounded deterministic facts exist on model failure, render a labeled template with its source. Drop unsupported claims and never offer a control override through the chat. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
