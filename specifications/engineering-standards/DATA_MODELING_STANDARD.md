# Data Modeling Standard

Use immutable version rows with parent and workspace keys. Foreign keys include workspace. Use unique request/sequence constraints and append audit in the same transaction. Index by entity and time, bound retention of disposable sessions.

## Verification
Test seed twice, isolation, concurrent writes, deletion scope, migration repeat, and restoration of an older reviewed snapshot.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
