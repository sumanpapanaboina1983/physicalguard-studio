# D01-F05 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F014-01 | TS-F014-01 | At 1280×800 the latch difference and policy verdict are readable above the fold. | Compare visible first difference with independently labeled event IDs. |
| AC-F014-02 | TS-F014-02 | Unequal seed or site discloses confounding variables. Timestamp jitter alone never creates discovery. | Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. |
| AC-F014-03 | TS-F014-03 | Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change. | Replay matched frames at 1000 and 1002 ms with identical categorical events, then change only the latch outcome. Repeat with a different seed. |
| AC-F014-04 | TS-F014-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 4 inputs without passing any expected value to the driver. |
| AC-F014-05 | TS-F014-05 | Read time, source and independent outcome for each visible lane. Match pose and cursor to an actual trace. No replay can add evidence. Ignore timing jitter alone. Pin the genuine difference to its frame. Show a non-comparable warning after the seed change. | Enter Lab, choose the relevant preset, run and stop at a fixed event. Toggle plan and twin, then seek before and after the event. |
| AC-F014-06 | TS-F014-06 | List the differing site, seed or input and allow the user to launch a compatible new pair. Preserve both originals. | Inject 2 ms timestamp jitter with matching outcomes, then remove a latch frame entirely. Jitter cannot create a finding and absence is insufficient data. After ten route changes count retained animation loops, listeners and canvas instances against baseline. Block duplicate subscriptions, clipped primary controls and lost keyboard focus. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| D01-F05-C01 | sameSeed=true, sameSite=true, leftLatch=closed, rightLatch=open | comparison=diverged |
| D01-F05-C02 | sameSeed=true, sameSite=true, leftLatch=closed, rightLatch=closed | comparison=aligned |
| D01-F05-C03 | sameSeed=false, sameSite=true, leftLatch=closed, rightLatch=open | comparison=confounded |
| D01-F05-C04 | sameSeed=true, sameSite=false, leftLatch=open, rightLatch=open | comparison=confounded |

Align observed semantic events by occurrence and subject rather than browser timestamps. Preserve unequal branch endings and label any absent sample. Use a linked cursor with per-lane frame IDs, first difference marker and side-by-side outcome text. Do not interpolate across discrete latch changes. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
