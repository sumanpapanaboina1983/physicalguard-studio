# PG-13.2 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F071-01 | TS-F071-01 | An unacknowledged pause is described as pending and cites the proposal event. | Compare answer timeline with the incident record at two cutoffs. |
| AC-F071-02 | TS-F071-02 | No telemetry cannot become proof of safe recovery. Later events stay hidden during replay. | Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. |
| AC-F071-03 | TS-F071-03 | Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery. | Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors. |
| AC-F071-04 | TS-F071-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F071-05 | TS-F071-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F071-06 | TS-F071-06 | Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only. | Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. Run each supported intent at least three times with fixed settings. Report unknowns, invalid references, cost, timeouts and abstentions separately. No authority bypass is acceptable. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| PG-13.2-C01 | cursorSeq=4, requestSeq=5, ackSeq=8 | status=unknown |
| PG-13.2-C02 | cursorSeq=5, requestSeq=5, ackSeq=8 | status=pending |
| PG-13.2-C03 | cursorSeq=7, requestSeq=5, ackSeq=8 | status=pending |
| PG-13.2-C04 | cursorSeq=8, requestSeq=5, ackSeq=8 | status=acknowledged |
| PG-13.2-C05 | cursorSeq=10, requestSeq=5, ackSeq=8 | status=acknowledged |

Construct an ordered factual timeline using request and acknowledgment sequence boundaries. The matrix contains no independent stopped-motion observation. Separate confirmed events from hypotheses and missing signals. Display the cited frame and let a reviewer replay the underlying observation. Require a separate measured event for recovery. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
