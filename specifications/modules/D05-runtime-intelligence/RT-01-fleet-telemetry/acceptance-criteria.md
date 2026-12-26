# RT-01 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F041-01 | TS-F041-01 | Interleaved Relay and Atlas samples populate separate inspectors. | Compare reduced positions with per-robot source streams including duplicates. |
| AC-F041-02 | TS-F041-02 | Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot. | Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. |
| AC-F041-03 | TS-F041-03 | Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch. | Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch. |
| AC-F041-04 | TS-F041-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F041-05 | TS-F041-05 | Inspect the timeline, pose and cargo at the same cursor. The current focus and selected machine survive a view switch. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch. | Use the accessible robot list to switch to Relay, select Atlas again and toggle the plan, zoom and follow controls while paused. |
| AC-F041-06 | TS-F041-06 | Label the last reading stale, request a full authorized state and bind a fresh stream cursor. | Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-01-C01 | lastSeq=10, incomingSeq=11, sameEpoch=true | state=current, projectedSeq=11 |
| RT-01-C02 | lastSeq=10, incomingSeq=10, sameEpoch=true | state=duplicate, projectedSeq=10 |
| RT-01-C03 | lastSeq=10, incomingSeq=9, sameEpoch=true | state=old, projectedSeq=10 |
| RT-01-C04 | lastSeq=10, incomingSeq=12, sameEpoch=true | state=gap, projectedSeq=12 |
| RT-01-C05 | lastSeq=10, incomingSeq=1, sameEpoch=false | state=resync, projectedSeq=10 |

Ignore old packets, deduplicate repeats and flag sequence gaps. A newer gap pose is display-only until reconciliation. Freeze old data as stale on epoch change. On reconnect obtain a trusted snapshot then rebase the local cursor. Throttle display updates independently of observation ingest. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
