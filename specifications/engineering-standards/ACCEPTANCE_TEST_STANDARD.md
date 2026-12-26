# Acceptance Test Standard

Give every behavior stable IDs, typed inputs, expected output, forbidden effects, recovery and an independent observer. Keep time and seeds fixed. Separate local, integration and provider suites.

## Verification
Fail required empty or skipped suites. Capture failed traces. Repeating the same broken assertion is never a substitute for correcting a mismatch.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
