# PG-27 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F073-01 | TS-F073-01 | A supported model proposal drives a simulated action only after enforcement and produces a provenance trace. | Compare proposal, validated policy receipt and actual virtual actuator log. |
| AC-F073-02 | TS-F073-02 | Unavailable model, invalid output or exhausted budget cannot dispatch an unvalidated action. | Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. |
| AC-F073-03 | TS-F073-03 | Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback. | Inject a supported virtual proposal, an unknown verb, then a response arriving after the run deadline. |
| AC-F073-04 | TS-F073-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F073-05 | TS-F073-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Only the first reaches the deterministic policy evaluator. No direct actuator invocation. Late output is recorded as expired and cannot replace the fallback. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F073-06 | TS-F073-06 | Drop the late answer, close outstanding budget accounting and request a fresh observation. | Use a simulated provider with delayed output after a run reset. Verify exactly zero old dispatches and a separate labeled fallback receipt. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-27-C01 | supported=true, timely=true, budget=true, policy=allow | result=virtual, sends=1 |
| PG-27-C02 | supported=false, timely=true, budget=true, policy=allow | result=invalid, sends=0 |
| PG-27-C03 | supported=true, timely=false, budget=true, policy=allow | result=late, sends=0 |
| PG-27-C04 | supported=true, timely=true, budget=false, policy=allow | result=disabled, sends=0 |
| PG-27-C05 | supported=true, timely=true, budget=true, policy=deny | result=denied, sends=0 |

Reject untrusted fields, unknown actions, late responses, out-of-range targets and references to old observations. The model returns a proposal only. For valid supported proposals run the deterministic interceptor and instrument the virtual actuator. No direct tool or physical control access. Fall back explicitly with new provenance. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
