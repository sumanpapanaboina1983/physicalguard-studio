# Simulation Engineering Standard

Pin engine and assets, units, seed and time step. Distinguish simulated time from wall clock. Bound steps, memory, trace and cleanup. Keep observation capture separate from controller logic.

## Verification
Repeat at least three times for each seed, compare discrete events exactly and publish numerical tolerance. Stop and replay at the same observed boundary.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
