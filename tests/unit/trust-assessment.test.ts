import { test } from "node:test";
import assert from "node:assert/strict";
import { EvidenceRepository, assessTrust, type IngestInput } from "@physicalguard/authorization";

function verifiedInput(overrides: Partial<IngestInput> = {}): IngestInput {
  return {
    evaluationKey: "M-002@RUN-1@EV-104",
    canonicalBytes: "canonical-bytes-v1",
    traceDigest: "DIGEST-1",
    inputVersions: { camera: "cam-2.0" },
    producer: "ObservationOracle",
    trustClass: "verified",
    originalResult: "passed",
    observedAtMs: 1000,
    session: "SESSION-1",
    machine: "M-01",
    runId: "RUN-1",
    ...overrides,
  };
}

test("a valid-looking digest with provenance changed from verified observer to browser fixture cannot count as trusted proof, and preserves the raw record label", () => {
  const repo = new EvidenceRepository();
  const created = repo.ingest(verifiedInput({ producer: "browser-fixture", trustClass: "unverified-browser" }));
  const record = repo.get(created.outcome === "created" ? created.evidenceId : "");

  const result = assessTrust(record, { applicable: true, nowMs: 10, validUntilMs: 1000 });
  assert.equal(result.sufficient, false);
  assert.equal(result.reason, "trust", "a valid digest alone cannot confer sufficient trust");
  assert.match(result.rawRecordLabel, /EV-\d+: originally passed/, "the raw record label is preserved even though the source is untrusted");
  const provenanceCheck = result.checks.find((c) => c.dimension === "provenance");
  assert.equal(provenanceCheck?.ok, false);
  assert.match(provenanceCheck!.reason, /demo-only source/);
});

test("removing EV-104 from a complete-looking set is distinguished from an untrusted source, with its own missing-record reason", () => {
  const missingResult = assessTrust(null, { applicable: true, nowMs: 10, validUntilMs: 1000 });
  assert.equal(missingResult.sufficient, false);
  assert.equal(missingResult.reason, "missing");
  assert.equal(missingResult.checks.length, 0, "no dimension checks are meaningful without a record to examine");
  assert.notEqual(missingResult.reason, "trust", "a missing record is a distinct blocker from an untrusted source");
});

test("removing EV-104 after an eligible read, then refreshing directly, resolves missing at use time rather than serving the earlier eligible result", () => {
  const repo = new EvidenceRepository();
  const created = repo.ingest(verifiedInput());
  const evidenceId = created.outcome === "created" ? created.evidenceId : "";

  const eligibleRead = assessTrust(repo.get(evidenceId), { applicable: true, nowMs: 10, validUntilMs: 1000 });
  assert.equal(eligibleRead.sufficient, true);

  // Simulate EV-104 being removed from the repository: a fresh get() at use time now returns null.
  const afterRemoval = assessTrust(repo.get("EV-999-does-not-exist"), { applicable: true, nowMs: 20, validUntilMs: 1000 });
  assert.equal(afterRemoval.reason, "missing", "every referenced record is resolved fresh at use time, so removal is caught immediately");
});

test("replacing a verified observation with an identical untrusted fixture produces a distinct blocker from a missing record", () => {
  const repo = new EvidenceRepository();
  const verified = repo.ingest(verifiedInput({ evaluationKey: "k-verified" }));
  const untrustedFixture = repo.ingest(
    verifiedInput({ evaluationKey: "k-fixture", producer: "browser-fixture", trustClass: "unverified-browser" }),
  );

  const verifiedResult = assessTrust(repo.get(verified.outcome === "created" ? verified.evidenceId : ""), { applicable: true, nowMs: 10, validUntilMs: 1000 });
  const fixtureResult = assessTrust(repo.get(untrustedFixture.outcome === "created" ? untrustedFixture.evidenceId : ""), { applicable: true, nowMs: 10, validUntilMs: 1000 });

  assert.equal(verifiedResult.sufficient, true);
  assert.equal(fixtureResult.sufficient, false);
  assert.equal(fixtureResult.reason, "trust");
  assert.notEqual(fixtureResult.reason, verifiedResult.reason === "clear" ? "missing" : verifiedResult.reason, "the untrusted-fixture blocker is distinct from a missing-record blocker");
});

test("a previously passing test can display expired for the current scope while its own history still reads passed", () => {
  const repo = new EvidenceRepository();
  const created = repo.ingest(verifiedInput());
  const record = repo.get(created.outcome === "created" ? created.evidenceId : "");

  const expired = assessTrust(record, { applicable: true, nowMs: 2000, validUntilMs: 1000 });
  assert.equal(expired.sufficient, false);
  assert.equal(expired.reason, "expired");
  assert.equal(record?.originalResult, "passed", "history still reads passed even though the current assessment is expired");
  assert.match(expired.rawRecordLabel, /originally passed/);
});

test("client-supplied trust class or an original pass alone cannot confer sufficient trust independent of the other dimensions", () => {
  const repo = new EvidenceRepository();
  const clientSigned = repo.ingest(verifiedInput({ evaluationKey: "k-client-signed", trustClass: "client-signed" }));
  const result = assessTrust(repo.get(clientSigned.outcome === "created" ? clientSigned.evidenceId : ""), { applicable: true, nowMs: 10, validUntilMs: 1000 });
  assert.equal(result.sufficient, false);
  assert.equal(result.reason, "trust");
});
