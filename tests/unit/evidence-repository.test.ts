import { test } from "node:test";
import assert from "node:assert/strict";
import { EvidenceRepository, type IngestInput } from "@physicalguard/authorization";

function baseInput(overrides: Partial<IngestInput> = {}): IngestInput {
  return {
    evaluationKey: "M-002@RUN-1@assertion-enforcement",
    canonicalBytes: "canonical-bytes-v1",
    traceDigest: "DIGEST-1",
    inputVersions: { controller: "4.1.0" },
    producer: "ObservationOracle",
    trustClass: "unverified-browser",
    originalResult: "passed",
    observedAtMs: 1000,
    session: "SESSION-1",
    machine: "M-01",
    runId: "RUN-1",
    ...overrides,
  };
}

test("submitting the same run and assertion twice returns the original evidence ID on identical retry; changing the verdict under the original key is rejected as a conflict with bytes unchanged; an independently executed run gets a distinct ID", () => {
  const repo = new EvidenceRepository();
  const first = repo.ingest(baseInput());
  assert.equal(first.outcome, "created");
  const originalId = first.outcome === "created" ? first.evidenceId : "";

  const identicalRetry = repo.ingest(baseInput());
  assert.deepEqual(identicalRetry, { outcome: "replay", evidenceId: originalId });

  const changedVerdict = repo.ingest(baseInput({ canonicalBytes: "canonical-bytes-v1-but-verdict-changed" }));
  assert.equal(changedVerdict.outcome, "conflict");
  assert.equal(changedVerdict.evidenceId, originalId, "the conflict references the original ID");
  assert.equal(repo.get(originalId)?.canonicalBytes, "canonical-bytes-v1", "the recorded bytes never changed");

  const independentRerun = repo.ingest(baseInput({ evaluationKey: "M-002@RUN-2@assertion-enforcement", runId: "RUN-2" }));
  assert.equal(independentRerun.outcome, "created");
  assert.notEqual(independentRerun.evidenceId, originalId, "a genuinely new run obtains a distinct ID");
});

test("replaying a trace three times and ingesting one independent rerun leaves exactly two rows, with the replayed IDs and stored bytes unchanged on a second read", () => {
  const repo = new EvidenceRepository();
  const r1 = repo.ingest(baseInput());
  const r2 = repo.ingest(baseInput());
  const r3 = repo.ingest(baseInput());
  assert.equal(r1.outcome, "created");
  assert.deepEqual(r2, { outcome: "replay", evidenceId: r1.evidenceId });
  assert.deepEqual(r3, { outcome: "replay", evidenceId: r1.evidenceId });

  repo.ingest(baseInput({ evaluationKey: "M-002@RUN-2@assertion-enforcement", runId: "RUN-2" }));

  assert.equal(repo.size, 2, "three replays of the same trace and one independent rerun produce exactly two rows");
  const secondRead = repo.get(r1.outcome === "created" ? r1.evidenceId : "");
  assert.equal(secondRead?.canonicalBytes, "canonical-bytes-v1", "a second read confirms the stored bytes are unchanged");
});

test("a historical correction appends a new record referencing the superseded one, without mutating the original record's bytes or ID", () => {
  const repo = new EvidenceRepository();
  const original = repo.ingest(baseInput());
  const originalId = original.outcome === "created" ? original.evidenceId : "";

  const correction = repo.correct(originalId, baseInput({ evaluationKey: "M-002@RUN-1@assertion-enforcement@correction", canonicalBytes: "corrected-bytes" }));
  assert.equal(correction.supersedes, originalId);
  assert.notEqual(correction.evidenceId, originalId);
  assert.equal(repo.get(originalId)?.canonicalBytes, "canonical-bytes-v1", "the original record's bytes are never mutated by a correction");
  assert.equal(repo.size, 2);
});

test("evidence is indexed by session, machine and run, so the same run's records can be listed back together", () => {
  const repo = new EvidenceRepository();
  repo.ingest(baseInput({ evaluationKey: "k1" }));
  repo.ingest(baseInput({ evaluationKey: "k2", canonicalBytes: "other-assertion-bytes" }));
  repo.ingest(baseInput({ evaluationKey: "k3-other-run", runId: "RUN-9" }));

  const forRun1 = repo.listBy("SESSION-1", "M-01", "RUN-1");
  assert.equal(forRun1.length, 2);
  assert.ok(forRun1.every((r) => r.runId === "RUN-1"));
});
