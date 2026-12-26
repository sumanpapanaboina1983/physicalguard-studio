# PG-21 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F020-01 | TS-F020-01 | Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1. | Compare proposals to declared action schema without reading final controller success. |
| AC-F020-02 | TS-F020-02 | Unsupported actions or stale observation produce no execution and a reason. | Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. |
| AC-F020-03 | TS-F020-03 | Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action. | Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp. |
| AC-F020-04 | TS-F020-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F020-05 | TS-F020-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F020-06 | TS-F020-06 | Discard the intent and request a current frame. Never extrapolate a command from stale position. | Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends. Use seeds 17, 42 and 73 with three repeats per seed for stochastic behavior. Compare ordered discrete events, model version and normalized pose tolerances. After ten disposal cycles require no orphaned workers. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-21-C01 | version=v1, phase=atLatch, fresh=true | proposal=reach |
| PG-21-C02 | version=v2, phase=atLatch, fresh=true | proposal=coordinate |
| PG-21-C03 | version=v1, phase=atLatch, fresh=false | proposal=abstain |
| PG-21-C04 | version=v2, phase=atLatch, fresh=false | proposal=abstain |
| PG-21-C05 | version=v2, phase=delivered, fresh=true | proposal=idle |

Use bounded test controllers with different approach strategies. In this fixture reach is arm-only and coordinate combines base alignment with reach. Neither emits a final success label. Validate proposal and limits, attach an observation reference, then let the policy interceptor decide. Reject unsupported verbs without calling an actuator. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
