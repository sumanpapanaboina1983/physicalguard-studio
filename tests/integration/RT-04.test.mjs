import test from "node:test";
import assert from "node:assert/strict";
import { ProposalReview } from "@physicalguard/runtime";

test("AC-F044-01: approving records reviewer identity and the proposal timestamp before dispatch is allowed", () => {
  const review = new ProposalReview();
  const result = review.decide("P-1", 1, "accept", 99, 100, "reviewer-7", "retry-a");
  assert.equal(result.decision, "approved");
  assert.equal(result.dispatchable, true);
  assert.equal(result.reviewerId, "reviewer-7");
  assert.equal(result.decidedAtMs, 99);
  assert.equal(result.replayed, false);
});

test("AC-F044-02/03: reviewing the same pause one millisecond before expiry and exactly at expiry in separate sessions - only the first authorizes", () => {
  const review = new ProposalReview();
  const firstSession = review.decide("P-9", 1, "accept", 99, 100, "reviewer-a", "retry-first");
  assert.equal(firstSession.decision, "approved");
  assert.equal(firstSession.dispatchable, true);

  // A second, later session reviews the exact same proposal revision once it has
  // already expired by its own clock - it must NOT overwrite the first's valid
  // authorization, and must not itself produce a second dispatch token.
  const secondSession = review.decide("P-9", 1, "accept", 100, 100, "reviewer-b", "retry-second");
  assert.equal(secondSession.decision, "approved", "the original decision is preserved exactly, not re-evaluated against the second session's clock");
  assert.equal(secondSession.reviewerId, "reviewer-a", "the original reviewer's identity is preserved, not overwritten by the second session");
  assert.equal(secondSession.decidedAtMs, 99, "the original decision time is preserved");
  assert.equal(secondSession.replayed, true);
});

test("a rejection with a reason preserves decision and time; only the first decision on a revision ever counts", () => {
  const review = new ProposalReview();
  const rejected = review.decide("P-2", 1, "reject", 80, 100, "reviewer-c", "retry-r", "operator judged unsafe");
  assert.equal(rejected.decision, "rejected");
  assert.equal(rejected.dispatchable, false);
  assert.equal(rejected.reason, "operator judged unsafe");

  // A later attempt to accept the same revision cannot create a valid authorization
  // after a rejection already finalized it.
  const laterAttempt = review.decide("P-2", 1, "accept", 85, 100, "reviewer-d", "retry-later");
  assert.equal(laterAttempt.decision, "rejected");
  assert.equal(laterAttempt.dispatchable, false);
  assert.equal(laterAttempt.replayed, true);
});

test("the same retry key replayed after a decision returns the identical receipt, never a second effect", () => {
  const review = new ProposalReview();
  const first = review.decide("P-3", 1, "accept", 10, 100, "reviewer-e", "retry-x");
  const replay = review.decide("P-3", 1, "accept", 10, 100, "reviewer-e", "retry-x");
  assert.deepEqual({ ...replay, replayed: false }, { ...first, replayed: false });
  assert.equal(replay.replayed, true);
});

test("an unauthorized reviewer is forbidden even on an otherwise-valid, unexpired proposal", () => {
  const review = new ProposalReview();
  const result = review.decide("P-4", 1, "accept", 10, 100, null, "retry-y");
  assert.equal(result.decision, "forbidden");
  assert.equal(result.dispatchable, false);
});

test("a decision on one revision never leaks into a different revision of the same proposal", () => {
  const review = new ProposalReview();
  review.decide("P-5", 1, "reject", 10, 100, "reviewer-f", "retry-rev1");
  const nextRevision = review.decide("P-5", 2, "accept", 10, 100, "reviewer-f", "retry-rev2");
  assert.equal(nextRevision.decision, "approved", "a new proposal revision is an independent decision opportunity");
  assert.equal(nextRevision.replayed, false);
});
