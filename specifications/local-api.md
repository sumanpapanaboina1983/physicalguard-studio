# Local API and data lifecycle

`apps/api/src/server.ts` serves the built app and API on a single trusted loopback origin. Browser calls reside in `apps/bridge/main.ts`. POST and DELETE require the header `X-PG-Studio: 1`. If Origin is present it must match. Cookies are HttpOnly and SameSite Strict. The cookie contains a random token and SQL stores its SHA-256 digest. This is a local guest capability. It cannot attest a reviewer's identity.

| Method and path | Request | Result |
|---|---|---|
| GET /api/v1/health | None | 200 process version after migration |
| POST /api/v1/sessions | Custom header, empty body | 201 new cookie and expiry, one hour |
| POST /api/v1/runs | Session, JSON pg-run/1 and Idempotency-Key of 1–80 letters, digits, underscore or hyphen | 201 new receipt, 200 identical retry, 409 different content under that key |
| GET /api/v1/runs | Session | 200 items with the newest timestamps first |
| DELETE /api/v1/sessions/current | Session and custom header | 200 cascade delete and expire cookie |

## Inputs and trust

A record can be exported in Lab. See [source contract](../apps/studio/design/integration-notes.md). This starter checks the diagnostic subset in apps/api/src/parse.ts. The bounds include 1 MiB, depth 12, 6,001 rows per series, contiguous zero-based sequence, ordered times, 600,000 ms cutoff and a 1 ms endpoint tolerance. Accept R-104, v1 or v2, mission M-001 or M-002 and observe or enforce. Keep additional source metadata in the digest. Validation of every environment, provenance and part field belongs to the trusted ingestion feature.

For M-002 any observed restricted crate or open latch fails. Gaps, early stops without a violation, missing latch state, missing proposals or observe-only traces cannot earn a diagnostic pass. An enforced matching denial with no restricted effect passes the narrow check. M-001 checks a delivered parcel and a matching allowed proposal. The receipt contains an ID, run ID, mission, creation time, cutoff, digest, result, reason, `trust=unverified-browser` and `releaseCredit=false`. Never transform these receipts into approvals.

A session row lock serializes record writes. The database stores the summary, digest and request key, excluding raw frames and events. Store up to 50 summaries per session. Expired rows become inaccessible at expiry and are physically purged on subsequent session creation. Explicit clear deletes immediately. The UI reset affects tab state separately. Use synthetic data only. No public authentication, quota service, durable audit, live robot dispatch or trusted pass/fail certification is provided.

## Failure handling

400 bad JSON or key, 401 absent or expired session, 403 origin or header, 413 size limit, 415 content type, 422 shape, 429 full session. Retry only with the original key and payload. The bridge opens a new session on a 401 during an explicit save. A failed diagnostic never edits a workspace decision. Request logs omit body, cookies and database URL.
