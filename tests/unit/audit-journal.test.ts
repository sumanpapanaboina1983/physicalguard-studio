import { test } from "node:test";
import assert from "node:assert/strict";
import { AuditJournal } from "@physicalguard/authorization";

test("committing a candidate, rolling back a review and retrying its successful replacement twice reconstructs the committed changes once each, with no success event for the rollback", () => {
  const journal = new AuditJournal();

  const commitCandidate = journal.append("WS-1", "OP-commit-candidate", true, {
    subject: "candidate",
    action: "commit",
    reason: "upgrade approved",
    revisionRef: "REV-1",
    atMs: 100,
  });
  assert.equal(commitCandidate.eventsAdded, 1);
  assert.equal(commitCandidate.lastSeq, 1);

  const rolledBackReview = journal.append("WS-1", "OP-review", false, {
    subject: "review",
    action: "approve",
    reason: "basis changed mid-review",
    revisionRef: "REV-1",
    atMs: 150,
  });
  assert.equal(rolledBackReview.eventsAdded, 0, "a rolled-back operation has no success event");
  assert.equal(rolledBackReview.lastSeq, 1, "the sequence never advances for a rollback");

  const firstRetry = journal.append("WS-1", "OP-replacement", true, {
    subject: "candidate",
    action: "replace",
    reason: "successful replacement",
    revisionRef: "REV-2",
    atMs: 200,
  });
  assert.equal(firstRetry.eventsAdded, 1);
  assert.equal(firstRetry.lastSeq, 2);

  const secondRetrySameOperation = journal.append("WS-1", "OP-replacement", true, {
    subject: "candidate",
    action: "replace",
    reason: "successful replacement",
    revisionRef: "REV-2",
    atMs: 250,
  });
  assert.equal(secondRetrySameOperation.eventsAdded, 0, "a repeated committed request under the same operation key is the same event, not a new one");
  assert.equal(secondRetrySameOperation.lastSeq, 2);

  const page1 = journal.page("WS-1", 0, 2);
  assert.equal(page1.events.length, 2);
  assert.equal(page1.nextCursor, null, "the two committed events fit entirely in a two-row cursor page");
  assert.ok(!page1.events.some((e) => e.action === "approve"), "no success event exists for the rolled-back review");
});

test("a two-row audit cursor union equals the scoped full history without gaps", () => {
  const journal = new AuditJournal();
  for (let i = 1; i <= 5; i++) {
    journal.append("WS-1", `OP-${i}`, true, { subject: "candidate", action: "commit", reason: `step ${i}`, revisionRef: `REV-${i}`, atMs: i * 10 });
  }

  const page1 = journal.page("WS-1", 0, 2);
  const page2 = journal.page("WS-1", page1.events.at(-1)!.seq, 2);
  const page3 = journal.page("WS-1", page2.events.at(-1)!.seq, 2);

  const unionSeqs = [...page1.events, ...page2.events, ...page3.events].map((e) => e.seq);
  assert.deepEqual(unionSeqs, [1, 2, 3, 4, 5], "the page union reconstructs the full scoped history without gaps or duplicates");
  assert.equal(page3.nextCursor, null, "the final page correctly reports no further records");
});

test("forcing an audit write failure then retrying after rollback, while a second commit occurs, leaves no missing or duplicated original records", () => {
  const journal = new AuditJournal();

  const failedAttempt = journal.append("WS-1", "OP-A", false, { subject: "candidate", action: "commit", reason: "write failed", revisionRef: "REV-1", atMs: 10 });
  assert.equal(failedAttempt.eventsAdded, 0);

  const retryAfterRollback = journal.append("WS-1", "OP-A", true, { subject: "candidate", action: "commit", reason: "retried after rollback", revisionRef: "REV-1", atMs: 20 });
  assert.equal(retryAfterRollback.eventsAdded, 1);
  assert.equal(retryAfterRollback.lastSeq, 1);

  const secondCommit = journal.append("WS-1", "OP-B", true, { subject: "candidate", action: "commit", reason: "second commit", revisionRef: "REV-2", atMs: 30 });
  assert.equal(secondCommit.eventsAdded, 1);
  assert.equal(secondCommit.lastSeq, 2);

  const fullPage = journal.page("WS-1", 0, 10);
  assert.equal(fullPage.events.length, 2, "exactly the two genuinely committed records exist, no duplicate from the retried operation and nothing missing");
  assert.equal(journal.diagnostics("WS-1").length, 1, "the original failed attempt is recorded in the separate diagnostic stream");
});

test("sensitive detail fields are redacted before an event is ever stored", () => {
  const journal = new AuditJournal();
  const result = journal.append("WS-1", "OP-A", true, {
    subject: "candidate",
    action: "commit",
    reason: "approved",
    revisionRef: "REV-1",
    atMs: 10,
    details: { prompt: "the raw operator prompt text", authorizationToken: "secret-value", note: "safe to show" },
  });
  assert.equal(result.event?.details.prompt, "[redacted]");
  assert.equal(result.event?.details.authorizationToken, "[redacted]");
  assert.equal(result.event?.details.note, "safe to show");
});
