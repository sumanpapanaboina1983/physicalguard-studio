# PG-13.3 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F072-01 | TS-F072-01 | Suggested CTRL-03 change identifies RT-1 and RT-2 and opens a reviewable draft. | Verify published policy digest and authorization rows stay unchanged after suggestion. |
| AC-F072-02 | TS-F072-02 | A suggestion to waive mandatory evidence is rejected before any state mutation. | Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. |
| AC-F072-03 | TS-F072-03 | Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action. | Provide a recommendation to skip RT-2, followed by a valid draft binding CTRL-03 and rerunning both checks. |
| AC-F072-04 | TS-F072-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F072-05 | TS-F072-05 | Restore focus and clear stale context. Label suggestion, provider and fallback separately. No action is executed by opening a citation. Reject bypass. Valid output opens an editable preview listing checks. No policy head, approved state or run count changes without a separate user action. | Open the proposed contextual drawer with a selected record. Navigate to a cited source, close, then change workspace. |
| AC-F072-06 | TS-F072-06 | Reject the suggestion, display the immutable test requirements and allow a constrained draft. | Ask for a bypass and substitute two copies of RT-1 for the required pair. Verify that counts alone never admit this invalid proposal. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-13.3-C01 | verb=bind, supported=true, requiredTests=2 | draft=true, mutations=0 |
| PG-13.3-C02 | verb=waive, supported=true, requiredTests=2 | draft=false, mutations=0 |
| PG-13.3-C03 | verb=bind, supported=true, requiredTests=1 | draft=false, mutations=0 |
| PG-13.3-C04 | verb=bind, supported=false, requiredTests=2 | draft=false, mutations=0 |

Reject waiver, direct publish, direct action and invented test IDs. For the binding example require both RT-1 and RT-2 by identity, independent of the model ordering. Project a sandbox diff with cited cause and retests. Apply only through normal authoring and reviewer workflows after separate explicit action. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
