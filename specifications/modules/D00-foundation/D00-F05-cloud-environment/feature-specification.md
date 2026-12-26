# D00-F05 · Cloud environment · scope

## User and value

As the delivery engineer, I need to verify the following outcome before moving on.

> A second signed-out client loads the deployed shell, writes a harmless scoped record and reads only its own data.

**FR-F005-01** — Use the Amplify skill on a deployable app root, test static assets, trusted write, isolated read, migrations and rollback before selecting hosting pattern.

**BR-F005-01** — A host without trusted transaction support blocks authorization rollout even when static hosting works.

## Walkthrough

1. Load the exact preview in two fresh browser contexts. Put a unique marker in A. Read from B and then reload A.
2. B sees no marker. A recovers its value through the trusted API. Record the build ID, response codes and cleanup. A static page alone fails this check.
3. Simulate the four probe failures with a local transport. For HC04 and HC05 independently verify the real public URL and backend isolation while signed out.

Fail closed on unknown cost or authority. A local receipt never proves public reachability. Keep operations inside an approved target. A user must be able to recover from a blocked attempt without losing the prior selection.

## Decision boundary

Deploy only with existing authorization. Verify revision stamp, signed-out access, application asset MIME types and a scoped create/read through two isolated clients. Record preview revision, region, plan, migration and rollback reference privately. Run the seed migration twice against disposable data before promoting. 

**Out of scope for this change** — Rebuilding the Studio, assuming downstream features have shipped, and claiming unmeasured operational results. Review [Original requirement brief](../D00-F05-cloud-environment.md) for parent constraints. [Shared scope](../../../product-scope.md) governs the MVP and optional modules.
