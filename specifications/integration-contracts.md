# Integration Contracts

The [local API](local-api.md) documents the implemented subset. The following contract describes the larger planned product.

## Proposed HTTP boundary
Prefix /api/v1. JSON over HTTPS. Infer session, actor, time and workspace from trusted context. Reject unknown versions, validate allowed fields and references, redact logs. Return requestId, revision and data or error {code, message, retryable, fields}. 201 for new resources, 200 for reads or identical retries, 202 for queued jobs, 400 invalid payload, 401 expired, 403 forbidden, 404 invisible record, 409 stale or conflicting idempotency key, 422 unsupported scenario, 429 quota. A normal held assessment returns 200 with reasons.

| Operation | Minimum behavior |
|---|---|
| POST /sessions, POST /sessions/reset | Seed five records and two robots, issue secure cookie, invalidate old generation on reset. |
| POST /machines, /candidates, /snapshots | Require scoped parent and expected revision, return immutable new ID and diff. |
| POST /runs, /suites | Bind frozen snapshot, unique scenario IDs, seed and idempotency key. GET /runs/{id}/events?after=cursor paginates ordered events. |
| POST /assessments | Server loads facts from candidateId and scopeId. Return fingerprint, expiry, eligibility and blockers. |
| POST /reviews | Require decision, assessmentId, fingerprint, reason on rejection. Check current reviewer scope, recompute in transaction. No passport for rejection. |
| GET /passports/{id}, POST /passports/{id}/check | First returns original portable record. Second evaluates the requested scope at authoritative time. |
| POST /changes, GET /audit | Optional source ingestion with source and event ID. Cursor read scoped by subject, revision and kind. |

Writes use Idempotency-Key scoped by workspace and operation. Persist input digest and result in same transaction. Retry only identical requests. A changed payload with same key is a conflict. Recheck authorization on repeated reads. Record evaluation versions and compare preconditions at commit. Use bounded retry with jitter on transient reads. Never redispatch an uncertain command automatically.

~~~
POST /api/v1/assessments
{"candidateId":"cfg-v2","scopeId":"A-standard"}
200
{"requestId":"demo-1","revision":7,"data":{"status":"held","missing":[{"code":"CONTROL_REQUIRED","ref":"CTRL-03"}]}}
~~~

The design brief Appendix A includes a proposed event example. Normalize external frames only through adapters. All new API paths here are proposed project interfaces, independent of AWS CLI commands.
