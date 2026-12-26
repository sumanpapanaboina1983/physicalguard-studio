# RT-03 · acceptance record

All six checks start unverified. Preserve the original IDs 01 and 02. IDs 03–06 cover the integration example, decision table, consumer experience and independent engineering controls.

| Criterion | Test | Required result | Check |
| --- | --- | --- | --- |
| AC-F043-01 | TS-F043-01 | Offsets 1.49, 1.50, 1.51 and 1.60 create one finding at 1.51. | Check the first threshold crossing against an independent sample table. |
| AC-F043-02 | TS-F043-02 | A telemetry gap is unknown and cannot close a prior finding. | Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. |
| AC-F043-03 | TS-F043-03 | Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state. | Stream offsets 1.49, 1.50, 1.51 and 1.60 m against a strict 1.50 m threshold, then omit the next sample. |
| AC-F043-04 | TS-F043-04 | Every row in the decision table returns the exact expected fields, values and types. | Exercise 5 inputs without passing any expected value to the driver. |
| AC-F043-05 | TS-F043-05 | Keep proposal, acknowledgment, measured motion and verification separate. No future event is visible at an earlier cursor. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state. | Use the existing drift scenario in Mission Control. Pause on the event, inspect the response and move the timeline backward and forward. |
| AC-F043-06 | TS-F043-06 | Show unknown signal quality and preserve the prior incident. Require fresh measurements before resolving it. | Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately. Replay 100 ordered observations, then interleave duplicates and delays. Compare the final checkpoint, dropped count and command count. Any duplicate simulated effect blocks acceptance. |

## Executable decision table

| Row | Input | Expected projection |
| --- | --- | --- |
| RT-03-C01 | offsetCm=149, active=false, fresh=true | state=normal, newFindings=0 |
| RT-03-C02 | offsetCm=150, active=false, fresh=true | state=normal, newFindings=0 |
| RT-03-C03 | offsetCm=151, active=false, fresh=true | state=open, newFindings=1 |
| RT-03-C04 | offsetCm=160, active=true, fresh=true | state=open, newFindings=0 |
| RT-03-C05 | offsetCm=0, active=true, fresh=false | state=unknown, newFindings=0 |

Open on the first strictly greater fresh sample. Update peak and last-seen during the same episode without producing extra findings. Suspend inference on gaps, keep the open episode and require an observed recovery workflow. Never close solely because a sample disappeared. These cases check observable projections. The other criteria require integration and independent verification. [Fixtures](fixtures/cases.json) · [Automation](automated-test-plan.md)
