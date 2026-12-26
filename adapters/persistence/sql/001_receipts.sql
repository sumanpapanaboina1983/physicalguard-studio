CREATE TABLE pgstudio_sessions (
  sid text PRIMARY KEY, expires_ms bigint NOT NULL
);
CREATE INDEX pgstudio_expiry ON pgstudio_sessions(expires_ms);
CREATE TABLE pgstudio_receipts (
  sid text REFERENCES pgstudio_sessions ON DELETE CASCADE,
  idem text NOT NULL,
  payload jsonb NOT NULL CHECK (payload->>'releaseCredit' = 'false' AND payload->>'trust' = 'unverified-browser'),
  PRIMARY KEY (sid, idem)
);
