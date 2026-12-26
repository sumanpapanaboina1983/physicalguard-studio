# RT-01 · Fleet telemetry · scope

## User and value

As the fleet operator, I need to verify the following outcome before moving on.

> Interleaved Relay and Atlas samples populate separate inspectors.

**FR-F041-01** — Normalize metres and simulation clock, partition by run and robot, deduplicate and expose gaps and source age.

**BR-F041-01** — Out-of-order or stale packets cannot rewind current state. Reconnect obtains a fresh snapshot.

## Walkthrough

1. Deliver Atlas samples 10, 12, 11, 12 with interleaved Relay sample 3. Reconnect with a new stream epoch.
2. Latest Atlas stays 12 before reconnection. Gap requires reconciliation. Relay remains 3. Require a fresh snapshot before trusting the new epoch.
3. Shuffle two robot streams with duplicate packets, a missing index and a fresh epoch. Compare active marker sequence to the per-stream reference.

Use one stream epoch per robot and mission. Display freshness separately from incident state. All interventions are simulated. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Ignore old packets, deduplicate repeats and flag sequence gaps. A newer gap pose is display-only until reconciliation. Freeze old data as stale on epoch change. Keep a bounded recent-sample buffer and per-stream checkpoints. Do not write every animation frame to cloud storage. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../RT-01-fleet-telemetry.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
