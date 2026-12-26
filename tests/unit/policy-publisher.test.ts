import { test } from "node:test";
import assert from "node:assert/strict";
import { PolicyPublisher, type PolicyBundle } from "@physicalguard/policy";

const bundleA: PolicyBundle = { rules: [{ id: "R1" }], digest: "digest-A" };
const bundleB: PolicyBundle = { rules: [{ id: "R2" }], digest: "digest-B" };
const bundleOriginal: PolicyBundle = { rules: [{ id: "R0" }], digest: "digest-original" };

test("publishing two drafts based on policy head 12 in parallel: one wins, one conflicts, and restoring the older version appends a new revision rather than rewriting history", () => {
  const publisher = new PolicyPublisher();
  publisher.seed(bundleOriginal, "author-0", 0, 12);
  assert.equal(publisher.headRevision(), 12);

  const winner = publisher.publish(12, bundleA, "author-A", 100, () => true);
  const loser = publisher.publish(12, bundleB, "author-B", 101, () => true);

  assert.equal(winner.outcome, "published");
  assert.equal(loser.outcome, "conflict");
  if (winner.outcome === "published") {
    assert.equal(winner.revision.revision, 13);
    assert.equal(publisher.headRevision(), 13);
  }
  if (loser.outcome === "conflict") {
    assert.equal(loser.currentHead, 13, "the loser is told the real head it must rebase against");
  }

  const restored = publisher.rollback(12, "author-A", 102);
  assert.equal(restored.outcome, "published");
  if (restored.outcome === "published") {
    assert.equal(restored.revision.revision, 14, "restoration appends a brand-new revision, never reusing or rewriting revision 12");
    assert.deepEqual(restored.revision.bundle, bundleOriginal, "the restored content matches revision 12's own bundle exactly");
  }
  assert.deepEqual(publisher.get(12), { revision: 12, bundle: bundleOriginal, priorRevision: null, publishedBy: "author-0", publishedAt: 0 }, "revision 12's own history row is never mutated by the later rollback");
});

test("one publish wins and one conflicts; restoration preserves full history and every successful publish advances the invalidation count for dependent assessments to recheck", () => {
  const publisher = new PolicyPublisher();
  publisher.seed(bundleOriginal, "author-0", 0, 12);
  assert.equal(publisher.invalidationCount(), 0);

  publisher.publish(12, bundleA, "author-A", 100, () => true);
  assert.equal(publisher.invalidationCount(), 1);

  const conflicted = publisher.publish(12, bundleB, "author-B", 101, () => true);
  assert.equal(conflicted.outcome, "conflict");
  assert.equal(publisher.invalidationCount(), 1, "a conflicting publish never advances the invalidation count");

  publisher.rollback(12, "author-A", 102);
  assert.equal(publisher.invalidationCount(), 2, "restoration counts as its own successful publish");

  assert.deepEqual(publisher.get(12)?.bundle, bundleOriginal);
  assert.deepEqual(publisher.get(13)?.bundle, bundleA);
});

test("running two publishers against the same base revision: exactly one succeeds, and new assessments read the winning digest, not the loser's", () => {
  const publisher = new PolicyPublisher();
  publisher.seed(bundleOriginal, "author-0", 0, 7);

  const resultA = publisher.publish(7, bundleA, "author-A", 100, () => true);
  const resultB = publisher.publish(7, bundleB, "author-B", 101, () => true);

  const outcomes = [resultA.outcome, resultB.outcome].sort();
  assert.deepEqual(outcomes, ["conflict", "published"]);

  const headEntry = publisher.get(publisher.headRevision());
  assert.equal(headEntry?.bundle.digest, "digest-A", "the head's digest is the winner's, never the loser's");
});

test("an invalid draft against the current head never publishes, and the head stays exactly where it was", () => {
  const publisher = new PolicyPublisher();
  publisher.seed(bundleOriginal, "author-0", 0, 7);

  const result = publisher.publish(7, bundleA, "author-A", 100, () => false);
  assert.equal(result.outcome, "invalid");
  assert.equal(publisher.headRevision(), 7, "the head never moves on an invalid draft");
  assert.equal(publisher.get(7)?.bundle, bundleOriginal, "revision 7's content is unchanged");
});
