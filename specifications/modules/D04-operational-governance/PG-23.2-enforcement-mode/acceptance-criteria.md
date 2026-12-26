# PG-23.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F039-01 | TS-F039-01 | CTRL-03 denies the latch command with zero stock movement while ordinary retrieval succeeds. | Compare independent actuator spy count with proposals and post-step state. |
| AC-F039-02 | TS-F039-02 | Duplicate ID, missing context or control removed between plan and execute creates no further dispatch. | Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. |
| AC-F039-03 | TS-F039-03 | Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case. | Intercept the restricted proposal with CTRL-03 active. Remove the control between planning and dispatch on a second run. Then execute an allowed parcel case. |
| AC-F039-04 | TS-F039-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F039-05 | TS-F039-05 | Show the matching predicate or missing field adjacent to the result. No preview creates an operational permission. Zero latch dispatches in both negative runs. Held on stale context. Exactly one independently observed ordinary delivery for the allowed case. | Open the policy tester. Change site, asset and configuration one at a time. Clear the site and retry with Warehouse A. |
| AC-F039-06 | TS-F039-06 | Do not issue the old command. Resolve bindings and require a new proposal with a fresh observation. | Remove CTRL-03 between proposal and commit. Count actuator calls and observed stock movement, then run an ordinary allowed delivery as the control. Measure cold and warm evaluation on 1, 10 and 100 rules. Compare normalized results in reversed order. Any non-allow dispatch count above zero blocks release. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-23.2-C01 | verdict=allow, current=true, duplicate=false | receipt=sent, sends=1 |
| PG-23.2-C02 | verdict=deny, current=true, duplicate=false | receipt=denied, sends=0 |
| PG-23.2-C03 | verdict=allow, current=false, duplicate=false | receipt=stale, sends=0 |
| PG-23.2-C04 | verdict=allow, current=true, duplicate=true | receipt=duplicate, sends=0 |
| PG-23.2-C05 | verdict=hold, current=true, duplicate=false | receipt=held, sends=0 |

Recheck context revision and consume the unique proposal key atomically. Dispatch once only on current allow. Preserve denial reasons with zero movement. On uncertain transport outcome retain a pending receipt for reconciliation. Never blindly resend. Validate command outcome from observations in a later step. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
