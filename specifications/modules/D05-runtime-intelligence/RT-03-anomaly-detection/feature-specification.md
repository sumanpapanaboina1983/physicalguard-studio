# RT-03 · Anomaly detection · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> Offsets 1.49, 1.50, 1.51 and 1.60 create one finding at 1.51.

**FR-F043-01** — Use strict greater-than 1.5 m in the demo, open once per continuous episode, retain timestamp, rule version and measured offset.

**BR-F043-01** — A telemetry gap is unknown and cannot close a prior finding.

## Walkthrough

1. Stream offsets 1.49, 1.50, 1.51 and 1.60 m against a strict 1.50 m threshold, then omit the next sample.
2. Open exactly once at the third sample. Retain the open incident through missing data. Report telemetry quality separately from alert state.
3. Drive 149, 150, 151 and 160 cm through the monitor in order and insert a telemetry gap after the first exceedance. Count incident and proposal creation separately.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Open on the first strictly greater fresh sample. Update peak and last-seen during the same episode without producing extra findings. Index episodes by robot, route, epoch and opening sequence. Persist the threshold revision and peak observation reference for replay. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-03-anomaly-detection.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
