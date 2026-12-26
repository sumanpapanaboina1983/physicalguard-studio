# PG-19 · Experiment playground · scope

## User and value

As the robotics engineer, I need to verify the following outcome before moving on.

> Run v1 and v2 on M-002 with matching seeds and preserve separate observations and outcomes.

**FR-F022-01** — Use the four presets and independent setup, freeze inputs on start, stream progress and permit pause, resume, cancel and repeat.

**BR-F022-01** — Editing a completed branch forks a new run. Cancelled work cannot resume through a late callback.

## Walkthrough

1. Run two M-002 branches from seed 17. Cancel the candidate as its final observation is queued. Let baseline finish.
2. Baseline retains its own terminal status. Candidate stays cancelled. A rerun has a fresh ID and the delayed sample cannot contribute evidence.
3. Cancel the right lane while the left finishes. Replay the stale completion callback and confirm the stopped branch generates no new pass.

Use fixed simulated time, pinned assets and normalized units. Synthetic sources must carry an explicit label. No hardware transport. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Route proposals through the configured isolated interceptor. Append only accepted observations for the current run generation. Track branch outcomes independently. Maintain a run header and per-lane cursor. Uniqueness covers workspace, snapshot and request key. Release each reserved slot on every terminal path. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-19-experiment-playground.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
