import { test } from "node:test";
import assert from "node:assert/strict";
import { ConfigurationService } from "@physicalguard/machines";

test("forking 3.8.1 to 4.2.0 opens both versions independently with no inherited authorization", () => {
  const service = new ConfigurationService();
  const parent = service.seed("M-1", { version: "3.8.1" }, { approvedBy: "ops", site: "Warehouse A" });
  const result = service.fork("M-1", parent.revision, { version: "4.2.0" }, "req-1");
  assert.equal(result.outcome, "forked");
  if (result.outcome !== "forked") return;

  assert.equal(result.child.approval, null, "a fork never inherits the parent's passport");
  assert.equal(service.get(parent.id)?.approval?.site, "Warehouse A", "the parent's own passport stays attached to it alone");
  assert.equal(service.get(parent.id)?.fields.version, "3.8.1", "the parent snapshot is untouched");
  assert.equal(result.child.fields.version, "4.2.0");
  assert.equal(service.activeConfiguration("M-1")?.id, parent.id, "the active baseline stays on the parent after a fork");
});

test("a competing stale edit cannot overwrite the first; an identical retry replays the same child", () => {
  const service = new ConfigurationService();
  const parent = service.seed("M-1", { version: "3.8.1" }, null, 7);
  assert.equal(service.headRevision("M-1"), 7);

  const first = service.fork("M-1", 7, { version: "4.0.0" }, "req-A");
  assert.equal(first.outcome, "forked");
  if (first.outcome !== "forked") return;
  assert.equal(service.headRevision("M-1"), 8);

  const competingStale = service.fork("M-1", 7, { version: "4.1.0" }, "req-B");
  assert.equal(competingStale.outcome, "conflict");
  if (competingStale.outcome === "conflict") assert.equal(competingStale.currentRevision, 8);

  const identicalRetry = service.fork("M-1", 7, { version: "4.0.0" }, "req-A");
  assert.equal(identicalRetry.outcome, "replay");
  if (identicalRetry.outcome === "replay") assert.equal(identicalRetry.child.id, first.child.id);
  assert.equal(service.headRevision("M-1"), 8, "a replay never bumps the head again");
  assert.equal(service.get(parent.id)?.approval, null);
});

test("retrying the loser of a concurrent fork after refreshing the head creates exactly one child, with no inherited site approval", () => {
  const service = new ConfigurationService();
  service.seed("M-1", { version: "3.8.1" }, { approvedBy: "ops", site: "Warehouse A" }, 7);

  const winner = service.fork("M-1", 7, { version: "4.0.0" }, "req-winner");
  assert.equal(winner.outcome, "forked");
  const loser = service.fork("M-1", 7, { version: "4.1.0" }, "req-loser");
  assert.equal(loser.outcome, "conflict");
  if (loser.outcome !== "conflict") return;

  const retried = service.fork("M-1", loser.currentRevision, { version: "4.1.0" }, "req-loser-retry");
  assert.equal(retried.outcome, "forked");
  if (retried.outcome !== "forked") return;
  assert.equal(retried.child.approval, null, "the retried fork still inherits no site approval");
  assert.equal(service.headRevision("M-1"), 9, "exactly one new child beyond the winner, not two");
});
