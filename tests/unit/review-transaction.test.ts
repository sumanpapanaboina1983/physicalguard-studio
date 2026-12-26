import { test } from "node:test";
import assert from "node:assert/strict";
import { ReviewTransaction } from "@physicalguard/authorization";

test("two tabs open the same eligible fingerprint: changing a control before confirming tab A yields a stale conflict, and tab B can only reject against a fresh reviewable state; neither path issues a passport", () => {
  const tx = new ReviewTransaction();

  const tabA = tx.confirm(
    { reviewerAuthorized: true, openedFingerprint: "FP-1", requestKey: "REQ-A", choice: "approve" },
    () => ({ currentFingerprint: "FP-2", eligible: true }),
  );
  assert.equal(tabA.http, 409);
  assert.equal(tabA.reason, "stale-fingerprint");
  assert.equal(tabA.issued, false);

  const tabB = tx.confirm(
    { reviewerAuthorized: true, openedFingerprint: "FP-2", requestKey: "REQ-B", choice: "reject" },
    () => ({ currentFingerprint: "FP-2", eligible: true }),
  );
  assert.equal(tabB.http, 201, "a rejection against a fresh reviewable state is a committed decision, not a conflict");
  assert.equal(tabB.issued, false, "a rejection never issues a passport");

  assert.equal(tx.issuedCount, 0, "neither path produces an approved passport");
});

test("a repeat valid approval with one request key reads the existing receipt instead of producing a second decision", () => {
  const tx = new ReviewTransaction();
  const request = { reviewerAuthorized: true, openedFingerprint: "FP-1", requestKey: "REQ-A", choice: "approve" as const };
  const recheck = () => ({ currentFingerprint: "FP-1", eligible: true });

  const first = tx.confirm(request, recheck);
  const second = tx.confirm(request, recheck);

  assert.equal(first.http, 201);
  assert.equal(second.decisionId, first.decisionId, "the matching retry returns the exact same decision");
  assert.equal(tx.decisionCount, 1, "no second decision was ever committed");
});

test("pausing at confirmation while the policy changes from a second connection yields zero approvals; refreshing then double-clicking never duplicates the decision", () => {
  const tx = new ReviewTransaction();

  const pausedThenResumed = tx.confirm(
    { reviewerAuthorized: true, openedFingerprint: "FP-OLD-POLICY", requestKey: "REQ-A", choice: "approve" },
    () => ({ currentFingerprint: "FP-NEW-POLICY", eligible: true }),
  );
  assert.equal(pausedThenResumed.http, 409);
  assert.equal(tx.issuedCount, 0, "the stale confirmation never produces an approval");

  const refreshed = { reviewerAuthorized: true, openedFingerprint: "FP-NEW-POLICY", requestKey: "REQ-DOUBLE", choice: "approve" as const };
  const recheck = () => ({ currentFingerprint: "FP-NEW-POLICY", eligible: true });
  const firstClick = tx.confirm(refreshed, recheck);
  const secondClick = tx.confirm(refreshed, recheck);

  assert.equal(firstClick.issued, true);
  assert.equal(secondClick.decisionId, firstClick.decisionId, "the concurrent double-click reads the same receipt");
  assert.equal(tx.issuedCount, 1, "only one approval was ever issued despite the double-click");
});

test("an unauthorized reviewer is refused before the fingerprint is ever checked", () => {
  const tx = new ReviewTransaction();
  const outcome = tx.confirm(
    { reviewerAuthorized: false, openedFingerprint: "FP-1", requestKey: "REQ-A", choice: "approve" },
    () => ({ currentFingerprint: "FP-1", eligible: true }),
  );
  assert.equal(outcome.http, 403);
  assert.equal(outcome.reason, "unauthorized");
  assert.equal(tx.decisionCount, 0, "an unauthorized attempt is never recorded as a decision");
});

test("cancellation never calling confirm leaves no decision at all, distinct from a rejection which is a real committed decision", () => {
  const tx = new ReviewTransaction();
  assert.equal(tx.decisionCount, 0, "cancellation records nothing");

  tx.confirm(
    { reviewerAuthorized: true, openedFingerprint: "FP-1", requestKey: "REQ-A", choice: "reject" },
    () => ({ currentFingerprint: "FP-1", eligible: true }),
  );
  assert.equal(tx.decisionCount, 1, "a rejection is a real decision, unlike a cancellation");
});
