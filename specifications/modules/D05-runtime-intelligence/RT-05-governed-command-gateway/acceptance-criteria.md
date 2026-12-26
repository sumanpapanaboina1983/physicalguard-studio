# RT-05 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F045-01 | TS-F045-01 | One approved simulated pause produces one send and a matching acknowledgment. | Compare transport spy and observed robot motion with the command log. |
| AC-F045-02 | TS-F045-02 | Dropped acknowledgment shows unconfirmed status, never retries blindly or claims completion. | Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. |
| AC-F045-03 | TS-F045-03 | One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event. | Stub one successful simulated send, lose the acknowledgment and repeat the identical command ID. Later deliver the matching acknowledgment twice. |
| AC-F045-04 | TS-F045-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F045-05 | TS-F045-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. One outbound send. State remains unconfirmed until acknowledgment. Confirmation of physical effect still requires a separate observed event. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F045-06 | TS-F045-06 | Show unconfirmed status and reconcile by command ID. Never resend on an ambiguous outcome. | Interrupt the acknowledgment after the simulated receiver commits. Retry the same request and confirm the receiver sees one command only. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-05-C01 | approved=true, duplicate=false, ack=true | status=acknowledged, sends=1 |
| RT-05-C02 | approved=true, duplicate=false, ack=false | status=unconfirmed, sends=1 |
| RT-05-C03 | approved=true, duplicate=true, ack=true | status=duplicate, sends=0 |
| RT-05-C04 | approved=false, duplicate=false, ack=false | status=denied, sends=0 |

Invoke only the PG-23.2 simulated boundary with an idempotent command key. Correlate replies to robot and command. Treat duplicates in this projection as no new send. On dropped acknowledgment expose unconfirmed state and query prior receipt. Even a matching acknowledgment requires separate observed motion confirmation. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
