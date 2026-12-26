# PG-14 · Configuration ingestion · scope

## User and value

As the machine owner, I need to verify the following outcome before moving on.

> Repeated event ID and identical payload produce one candidate and one impact assessment.

**FR-F034-01** — Normalize authenticated changes and local CLI manifests through one comparison use case, store source offsets and return machine-readable impact.

**BR-F034-01** — Conflicting reuse of an ID or stale source version is rejected and quarantined.

## Walkthrough

1. Ingest source A event 42 three times, last with a different version. Ingest source B event 42 independently.
2. One A change and one impact computation. Quarantine conflicting A payload. B retains an independent event namespace.
3. Replay source A event 42 after the head changed, then send source B event 42. Confirm the two source namespaces do not share receipts.

Physical identity survives configuration changes. A declaration, an observed capability and permission are three different facts. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Look up a receipt by source and event before reading the current head. Return the existing candidate for equal content and quarantine conflicting reuse. Commit the change receipt, candidate and durable outbox atomically. Deduplicate impact jobs by candidate revision. Do not log full supplier payloads. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../PG-14-configuration-ingestion.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
