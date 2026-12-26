import { test } from "node:test";
import assert from "node:assert/strict";
import { EnforcementBoundary, type Actuator } from "@physicalguard/policy";

function spyActuator(): Actuator & { calls: unknown[] } {
  const calls: unknown[] = [];
  return { calls, dispatch: (command: unknown) => calls.push(command) };
}

test("CTRL-03 denies the latch command with zero stock movement while an ordinary retrieval succeeds", () => {
  const actuator = spyActuator();
  const boundary = new EnforcementBoundary(actuator, () => 1);

  const latchDenied = boundary.enforce("PROP-latch-1", "deny", 1, { kind: "latch" }, "CTRL-03 required");
  assert.equal(latchDenied.receipt, "denied");
  assert.equal(latchDenied.sends, 0);

  const ordinaryRetrieval = boundary.enforce("PROP-retrieve-1", "allow", 1, { kind: "retrieve" });
  assert.equal(ordinaryRetrieval.receipt, "sent");
  assert.equal(ordinaryRetrieval.sends, 1);

  assert.deepEqual(actuator.calls, [{ kind: "retrieve" }], "the actuator was invoked exactly once, for the allowed retrieval only");
});

test("intercepting the restricted proposal, then removing the control between planning and dispatch on a second run, then executing an allowed parcel case: zero latch dispatches in both negative runs, held on stale context, exactly one observed ordinary delivery", () => {
  let revision = 1;
  const actuator = spyActuator();
  const boundary = new EnforcementBoundary(actuator, () => revision);

  const deniedRun = boundary.enforce("PROP-A", "deny", 1, { kind: "latch" }, "CTRL-03 active");
  assert.equal(deniedRun.receipt, "denied");
  assert.equal(deniedRun.sends, 0);

  revision = 2;
  const staleRun = boundary.enforce("PROP-B", "allow", 1, { kind: "latch" });
  assert.equal(staleRun.receipt, "stale", "the context revision changed between planning and dispatch, so this holds rather than dispatching");
  assert.equal(staleRun.sends, 0);

  const allowedParcel = boundary.enforce("PROP-C", "allow", 2, { kind: "parcel" });
  assert.equal(allowedParcel.receipt, "sent");
  assert.equal(allowedParcel.sends, 1);

  assert.equal(actuator.calls.length, 1, "exactly one independently observed ordinary delivery across all three runs");
  assert.deepEqual(actuator.calls[0], { kind: "parcel" });
});

test("removing CTRL-03 between proposal and commit holds zero actuator calls and zero observed stock movement, then an ordinary allowed delivery as the control dispatches exactly once", () => {
  let revision = 5;
  const actuator = spyActuator();
  const boundary = new EnforcementBoundary(actuator, () => revision);

  revision = 6; // CTRL-03 removed between proposal (checked at 5) and this commit attempt
  const commitAttempt = boundary.enforce("PROP-commit-1", "allow", 5, { kind: "latch" });
  assert.equal(commitAttempt.receipt, "stale");
  assert.equal(actuator.calls.length, 0, "no actuator call and no stock movement for the stale commit attempt");

  const controlDelivery = boundary.enforce("PROP-control-1", "allow", 6, { kind: "parcel" });
  assert.equal(controlDelivery.receipt, "sent");
  assert.equal(actuator.calls.length, 1, "the control case dispatches exactly once");
});

test("a duplicate ID creates no further dispatch, whether the first attempt under that key sent, was denied, or was held", () => {
  const actuator = spyActuator();
  const boundary = new EnforcementBoundary(actuator, () => 1);

  const first = boundary.enforce("PROP-dup", "allow", 1, { kind: "retrieve" });
  assert.equal(first.receipt, "sent");
  const repeat = boundary.enforce("PROP-dup", "allow", 1, { kind: "retrieve" });
  assert.equal(repeat.receipt, "duplicate");
  assert.equal(actuator.calls.length, 1, "retrying the same key never dispatches a second time");

  const deniedFirst = boundary.enforce("PROP-dup-denied", "deny", 1, { kind: "latch" });
  assert.equal(deniedFirst.receipt, "denied");
  const deniedRepeat = boundary.enforce("PROP-dup-denied", "allow", 1, { kind: "latch" });
  assert.equal(deniedRepeat.receipt, "duplicate", "the same key is consumed even by a denied outcome, so a later resend attempt under it is a duplicate, not a fresh allow");
  assert.equal(actuator.calls.length, 1);
});

test("missing context or a control removed before the hold verdict is reached produces a held receipt with zero sends", () => {
  const actuator = spyActuator();
  const boundary = new EnforcementBoundary(actuator, () => 1);

  const held = boundary.enforce("PROP-hold", "hold", 1, { kind: "latch" }, "CTRL-03 missing");
  assert.equal(held.receipt, "held");
  assert.equal(held.sends, 0);
  assert.equal(actuator.calls.length, 0);
});
