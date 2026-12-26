# PG-28 · Learned controller · scope

## User and value

As the assisted engineer, I need to verify the following outcome before moving on.

> A fixed observation produces a supported action within documented numeric tolerance with model provenance.

**FR-F074-01** — Validate redistribution rights, pinned weights, input dimensions, normalization and supported action decoder. Run bounded browser inference through enforcement.

**BR-F074-01** — Missing weights, incompatible dimensions or invalid output disables inference and labels any fallback.

## Walkthrough

1. Load a licensed fixture with known shape and expected action range. Repeat with one missing observation dimension and a non-finite model output.
2. Check tolerance against a separately saved reference. Invalid variants disable the adapter. Show actual fallback source and record zero model-driven dispatches.
3. Compare a valid small deterministic reference with a truncated tensor and a decoder returning NaN. A failure cannot dispatch through an unvalidated fallback.

A model may explain or propose. Deterministic services retain all authority. Explicitly identify recordings and non-AI fallback. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Compare a pinned finite observation to a trusted reference tensor and bounded output tolerances. In the probe finite refers to decoder output after successful load. Keep model manifest, normalization revision, reference vectors and decoder bounds together. Remove unlicensed weights and clearly label any recorded output. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-28-learned-controller.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
