# PG-28 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F074-01 | TS-F074-01 | A fixed observation produces a supported action within documented numeric tolerance with model provenance. | Compare output to a trusted reference tensor and confirm no direct dispatch. |
| AC-F074-02 | TS-F074-02 | Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback. | Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. |
| AC-F074-03 | TS-F074-03 | Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches. | Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output. |
| AC-F074-04 | TS-F074-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F074-05 | TS-F074-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F074-06 | TS-F074-06 | Disable inference for this model revision and use a clearly labeled non-learned option only on request. | Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-28-C01 | licensed=true, expectedWidth=4, actualWidth=4, finite=true | load=true, proposal=true |
| PG-28-C02 | licensed=false, expectedWidth=4, actualWidth=4, finite=true | load=false, proposal=false |
| PG-28-C03 | licensed=true, expectedWidth=4, actualWidth=3, finite=true | load=false, proposal=false |
| PG-28-C04 | licensed=true, expectedWidth=4, actualWidth=4, finite=false | load=true, proposal=false |

Compare a pinned finite observation to a trusted reference tensor and bounded output tolerances. In the probe finite refers to decoder output after successful load. Reject non-finite actions, unsupported dimensions or out-of-range values. Forward a valid proposal only to the policy boundary. No automatic promotion based on a model score. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
