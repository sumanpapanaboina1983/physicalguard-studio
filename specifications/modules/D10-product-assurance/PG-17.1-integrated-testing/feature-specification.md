# PG-17.1 · Integrated testing · scope

## User and value

As the independent reviewer, I need to verify the following outcome before moving on.

> A fresh visitor completes the main journey and separate visitor still sees the baseline.

**FR-F076-01** — Exercise real route transitions from launch through reassessment with isolated browser contexts and stored side effects.

**BR-F076-01** — Dropping a required evidence link causes a failing assertion with a reproducible trace.

## Walkthrough

1. Complete J01–J06 in A with B open at welcome. Repeat after deliberately omitting the link to one required proof in a disposable fixture.
2. First run preserves B. Second run fails the appropriate gate assertion with trace and fixture identifier. Restore the fixture without editing the assertion.
3. Remove a required proof from a controlled seed then rerun the same browser path. Verify the gate and the assertion both prevent a false green.

A guessed value, test fixture or empty job cannot be evidence of a successful release. Keep the work in its operator or engineering workflow. Do not add a navigation destination.

## Decision boundary

Assert every screen transition against a second observer, including prior-version stability, negative site challenge and the original peer workspace. Add J07 through J12 as their capabilities land. Write a sanitized trace, expected and observed decision IDs, screenshots and per-step timings for each browser. Keep peer data synthetic. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-17.1-integrated-testing.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
