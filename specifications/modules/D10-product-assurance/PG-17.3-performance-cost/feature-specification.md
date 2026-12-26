# PG-17.3 · Performance cost · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> Repeated bounded workload produces raw measurements, distribution and a dated service breakdown.

**FR-F078-01** — Measure cold and warm start, trace size, reset cleanup, benchmark timing and billed usage separately, capture limitations.

**BR-F078-01** — Missing billing data is unmeasured. Unbounded workers or quota overrun fails the gate.

## Walkthrough

1. Use five warmups and 30 measured visits for a fixed route on one documented device. Remove the billing export in a second report.
2. Show count, p50 and p95 with raw samples and units. Missing cost remains unknown. Keep billed usage and local resource estimates in separate columns.
3. For samples numbered 1 through 30 milliseconds require nearest-rank p95 of 29 ms. Remove billing and compare the same run without implying zero cost.

A guessed value, test fixture or empty job cannot be evidence of a successful release. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Preserve raw failures, elapsed milliseconds, peak workers, cleanup counts and asset bytes. Compute p50 and nearest-rank p95 per platform without mixing runs. Write a raw sample file, environment manifest, calculation script version and sanitized billing reference. Exclude warmups from distributions and preserve failed attempts separately. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-17.3-performance-cost.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
