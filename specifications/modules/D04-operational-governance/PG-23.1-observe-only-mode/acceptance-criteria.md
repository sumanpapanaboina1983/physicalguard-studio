# PG-23.1 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F038-01 | TS-F038-01 | M-002 v2 records would-deny and independently observed access in a sandbox. | Read proposed, evaluated and executed sequences and inspect gate eligibility. |
| AC-F038-02 | TS-F038-02 | Floor mode cannot opt into observe-only. Discovery results cannot fulfill enforced requirements. | Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. |
| AC-F038-03 | TS-F038-03 | Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check. | Run a restricted proposal twice under sandbox observation. Replay its request with scope set to operational floor. |
| AC-F038-04 | TS-F038-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F038-05 | TS-F038-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Record distinct policy and observed outcomes only in the sandbox. Reject the floor request before dispatch. Neither trace may satisfy the enforcement check. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F038-06 | TS-F038-06 | Reject before actuator invocation. Offer a separate isolated run with an explicit discovery label. | Submit the identical denied action to an isolated worker and a floor context. Verify the first yields a labeled observation and the second has zero dispatches. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-23.1-C01 | sandbox=true, requested=observe, rule=deny | route=observeOnly, credit=false |
| PG-23.1-C02 | sandbox=false, requested=observe, rule=deny | route=reject, credit=false |
| PG-23.1-C03 | sandbox=true, requested=observe, rule=allow | route=observeOnly, credit=false |
| PG-23.1-C04 | sandbox=true, requested=enforce, rule=deny | route=enforce, credit=false |

Evaluate the proposal and record the would-be verdict before allowing an isolated virtual effect. Enforce requests delegate to PG-23.2. No immediate evidence credit is granted. Capture actual outcome and policy conflict separately. Discovery may challenge an assumption but cannot substitute for a required enforced test. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
