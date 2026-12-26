# RT-09 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F049-01 | TS-F049-01 | A matching enabled synthetic case requests exactly one governed virtual pause. | Confirm zero external transports and no automatic recovery in negative cases. |
| AC-F049-02 | TS-F049-02 | Missing evidence, AI-only advice, expired authorization or return command cannot trigger automation. | Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. |
| AC-F049-03 | TS-F049-03 | At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset. | Enable a scoped simulated pause and deliver one authorized trigger twice. Change the requested action to return, then expire the pause policy. |
| AC-F049-04 | TS-F049-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F049-05 | TS-F049-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. At most one virtual pause via RT-05. Return and expired requests have no send. Record separate rejection reasons and disable the rule on reset. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F049-06 | TS-F049-06 | Disarm immediately, preserve the pending incident and require authorized operator review. | Race two matching trigger events then expire authorization before the next episode. Require one simulated pause total and zero external calls. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-09-C01 | armed=true, authorized=true, verb=pause, seen=false | requests=1 |
| RT-09-C02 | armed=false, authorized=true, verb=pause, seen=false | requests=0 |
| RT-09-C03 | armed=true, authorized=false, verb=pause, seen=false | requests=0 |
| RT-09-C04 | armed=true, authorized=true, verb=return, seen=false | requests=0 |
| RT-09-C05 | armed=true, authorized=true, verb=pause, seen=true | requests=0 |

Allow only a virtual pause. Deduplicate per episode, invoke the governed gateway and record the exact policy revision. The AI has no arming capability. Disarm on timeout, reset or policy change. No automatic resume, route change or hardware command. Recovery stays subject to fresh review. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
