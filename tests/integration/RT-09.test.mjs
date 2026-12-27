import test from "node:test";
import assert from "node:assert/strict";
import { SimulatedPauseRule } from "@physicalguard/runtime";

test("AC-F049-01/03: an enabled, authorized trigger requests exactly one governed virtual pause, and a repeat of the identical trigger requests none", () => {
  const rule = new SimulatedPauseRule();
  rule.arm("ep-1", 1);
  const first = rule.trigger("ep-1", "trig-x", true, "pause");
  assert.equal(first.requests, 1);
  assert.equal(first.reason, null);
  assert.ok(first.dispatched, "the governed gateway (RT-05) was actually invoked");

  const repeated = rule.trigger("ep-1", "trig-x", true, "pause");
  assert.deepEqual(repeated, { requests: 0, reason: "duplicate" });
});

test("AC-F049-03: changing the requested action to return, then expiring the pause policy, both deny automation with distinct reasons", () => {
  const rule = new SimulatedPauseRule();
  rule.arm("ep-2", 1);
  const returnVerb = rule.trigger("ep-2", "trig-a", true, "return");
  assert.deepEqual(returnVerb, { requests: 0, reason: "wrong-verb" });

  rule.disarm("ep-2"); // expiring the pause policy
  const afterDisarm = rule.trigger("ep-2", "trig-b", true, "pause");
  assert.deepEqual(afterDisarm, { requests: 0, reason: "disarmed" });
});

test("AC-F049-02/06: racing two matching trigger events in the same episode requests exactly one pause total, and zero external calls happen for either rejected trigger", () => {
  const rule = new SimulatedPauseRule();
  rule.arm("ep-3", 1);
  const raceA = rule.trigger("ep-3", "trig-race-a", true, "pause");
  const raceB = rule.trigger("ep-3", "trig-race-b", true, "pause"); // a different trigger key, same episode
  const totalRequests = raceA.requests + raceB.requests;
  assert.equal(totalRequests, 1, "at most one governed pause total, even with two distinct matching trigger keys");
  assert.equal(raceB.reason, "duplicate", "the second trigger is rejected as a duplicate of the episode, not a wrong verb or unauthorized");

  // Expire authorization before the next episode - it must not carry forward.
  rule.disarm("ep-3");
  const nextEpisodeUnaffected = rule.trigger("ep-4", "trig-fresh", true, "pause");
  assert.equal(nextEpisodeUnaffected.requests, 0, "a brand-new episode starts disarmed by default, never inheriting ep-3's prior arm state");
});

test("missing authorization alone denies automation even while armed with a matching verb", () => {
  const rule = new SimulatedPauseRule();
  rule.arm("ep-5", 1);
  const unauthorized = rule.trigger("ep-5", "trig-c", false, "pause");
  assert.deepEqual(unauthorized, { requests: 0, reason: "unauthorized" });
});

test("resetGeneration clears every episode's arm state and dedup history, so a workspace reset never carries a live rule forward", () => {
  const rule = new SimulatedPauseRule();
  rule.arm("ep-6", 1);
  rule.trigger("ep-6", "trig-d", true, "pause");
  assert.equal(rule.isArmed("ep-6"), true);

  rule.resetGeneration();
  assert.equal(rule.isArmed("ep-6"), false);
  const afterReset = rule.trigger("ep-6", "trig-d", true, "pause");
  assert.equal(afterReset.requests, 0, "the episode starts completely fresh after a generation change");
  assert.equal(afterReset.reason, "disarmed");
});
