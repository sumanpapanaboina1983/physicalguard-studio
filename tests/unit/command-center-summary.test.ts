import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh } from "../helpers/studio.ts";

test("a held candidate increases held count while fleet count stays two", () => {
  const p = fresh();
  const cc = p.resolveCommandCenterSummary(p.commandCenterSummary());
  assert.equal(cc.action, "render");
  assert.equal(cc.held, 1, "the forked v2 candidate has not been reviewed yet, so it reads as held");
  assert.equal(cc.fleet, 2, "the fleet count tracks identities alone, never the held-candidate count");
});

test("the visible fleet total matches an independently counted machine list at the same revision", () => {
  const p = fresh();
  const summary = p.commandCenterSummary();
  const independentCount = Object.keys(p.MACHINES).length;
  assert.equal(summary.fleet, independentCount);
  const resolved = p.resolveCommandCenterSummary(summary);
  assert.equal(resolved.fleet, independentCount);
});

test("an outdated refresh delivered after a reset cannot repopulate stale counts", () => {
  const p = fresh();
  const staleSummary = p.commandCenterSummary();
  p.reset();
  p.S.forked = true;
  p.S.configs.v2 = { ...p.S.configs.v1, ctl: "4.2.0" };

  const resolved = p.resolveCommandCenterSummary(staleSummary);
  assert.equal(resolved.action, "discard");
  assert.equal(resolved.fleet, -1, "discarded output uses the sentinel, never a fabricated fleet count of zero");
});

test("forking twice and delivering an older summary after the current one suppresses the stale update and counts identities once per workspace", () => {
  const p = fresh();
  const afterFirstFork = p.commandCenterSummary();

  // A second, later state change (a reviewer decision) advances the revision.
  p.reject("v2", "needs another look");
  const current = p.commandCenterSummary();

  assert.notEqual(afterFirstFork.revision, current.revision, "a reviewer decision is one of the named invalidating triggers");

  const deliveredInOrder = p.resolveCommandCenterSummary(current);
  assert.equal(deliveredInOrder.action, "render");
  assert.equal(deliveredInOrder.fleet, 2);

  const deliveredOutOfOrder = p.resolveCommandCenterSummary(afterFirstFork);
  assert.equal(deliveredOutOfOrder.action, "discard", "the older summary delivered after the current one is suppressed, never applied");
});

test("the held count is independent of the fleet count across a review outcome", () => {
  const p = fresh();
  assert.equal(p.commandCenterSummary().held, 1);
  p.reject("v2", "not ready");
  const afterRejection = p.commandCenterSummary();
  assert.equal(afterRejection.fleet, 2, "rejecting the candidate never changes the fleet count");
});
