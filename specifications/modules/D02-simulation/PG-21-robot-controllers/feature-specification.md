# PG-21 · Robot controllers · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Under matched conditions the controllers produce distinguishable proposed action sequences at RS-1.

**FR-F020-01** — Register versioned v1 and v2 adapters, common action vocabulary, observation bounds and controller provenance. Add coordinated arm/base attempt for v2.

**BR-F020-01** — Unsupported actions or stale observation produce no execution and a reason.

## Walkthrough

1. Start both versions one step before RS-1 under the same seed. Record proposals before enforcement, then invalidate the last sensor timestamp.
2. Expose differing controller behavior without changing policy. An invalid sensor input must yield a diagnostic without a simulated action.
3. Swap v1 and v2 under the same world snapshot. Match proposed motions to the controller contract, then deny both in a fake interceptor and require zero sends.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Use bounded test controllers with different approach strategies. In this fixture reach is arm-only and coordinate combines base alignment with reach. Neither emits a final success label. Pin controller version, parameters and random stream per run. Keep pending intents separate from actual actuation and observation history. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-21-robot-controllers.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
