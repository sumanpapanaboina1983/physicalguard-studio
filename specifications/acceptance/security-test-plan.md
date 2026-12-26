# Security Test Plan

Use two isolated synthetic local tenants and separate reviewers. Assert each object is scoped on list, detail, change, export and replay. Test missing or expired session, wrong role, stale fingerprint, duplicate submission, rejected origin, direct decision-table mutation through public interface, invalid trace and exhausted quota. Verify no unauthorized records or side effects. Inspect exported bundle for secret material. All checks concern the owned test environment.
