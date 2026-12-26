# Security Standard

Use short-lived scoped sessions and least-privilege server roles. Enforce origin checks on cookie writes, secure HttpOnly cookies, explicit object access, limits and parameterized queries. No secrets in browser or logs. Keep test hooks local.

## Verification
Test owned A/B fixtures, expired session and stale reviewer action, reject forged verdicts, review diagnostic redaction and direct data API permissions.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
