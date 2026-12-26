# PG-13.2 · Incident investigation · scope

## User and value

As the assisted engineer, I need to verify the following outcome before moving on.

> An unacknowledged pause is described as pending and cites the proposal event.

**FR-F071-01** — Restrict narrative to events through the chosen time, distinguish causes from plausible hypotheses and show missing observations.

**BR-F071-01** — No telemetry cannot become proof of safe recovery. Later events stay hidden during replay.

## Walkthrough

1. Freeze an incident at the pause-request frame. Insert an acknowledgment five frames later and ask for current status at both cursors.
2. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery.
3. Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment.

A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Construct an ordered factual timeline using request and acknowledgment sequence boundaries. The matrix contains no independent stopped-motion observation. Key summaries by episode, cutoff, permission scope and model version. Redact identities from any retained snippets. Never mutate incident status. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-13.2-incident-investigation.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
