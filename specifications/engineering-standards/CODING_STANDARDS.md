# Coding Standards

Use strict TypeScript for new production code. Preserve original JS until migrated behind tests. Prefer discriminated unions for status, exhaustive handling and immutable values. Keep errors typed. Avoid hidden global state, untyped JSON and circular imports.

## Verification
Require lint, formatting, typecheck, unit test and a reviewed lockfile after scaffolding. Re-run without network-dependent fonts.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
