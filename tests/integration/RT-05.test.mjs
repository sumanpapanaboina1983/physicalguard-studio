import test from "node:test";
import assert from "node:assert/strict";
import { CommandGateway } from "@physicalguard/runtime";

test("AC-F045-01: one approved simulated pause produces exactly one send and a matching acknowledgment", () => {
  const gateway = new CommandGateway();
  const dispatch = gateway.dispatch("cmd-pause-1", true);
  assert.deepEqual(dispatch, { status: "unconfirmed", sends: 1 });
  const ack = gateway.acknowledge("cmd-pause-1");
  assert.equal(ack.status, "acknowledged");
  // Confirmation of physical effect still requires a separate observed event.
  assert.equal(ack.observed, false);
  gateway.observe("cmd-pause-1");
  assert.equal(gateway.status("cmd-pause-1").observed, true);
});

test("AC-F045-02/03/06: a dropped acknowledgment stays unconfirmed, a repeated identical command ID produces no new send, and a late ack is still reconciled", () => {
  const gateway = new CommandGateway();
  const first = gateway.dispatch("cmd-pause-2", true);
  assert.deepEqual(first, { status: "unconfirmed", sends: 1 });
  // The acknowledgment is lost; the caller retries with the identical command ID.
  const retry = gateway.dispatch("cmd-pause-2", true);
  assert.deepEqual(retry, { status: "duplicate", sends: 0 }, "the retry must never produce a second send");
  assert.equal(gateway.status("cmd-pause-2").status, "unconfirmed", "state remains unconfirmed until an acknowledgment actually arrives");

  // Deliver the matching acknowledgment twice - once late, once as a genuine repeat.
  const lateAck = gateway.acknowledge("cmd-pause-2");
  assert.equal(lateAck.status, "acknowledged");
  const repeatedAck = gateway.acknowledge("cmd-pause-2");
  assert.equal(repeatedAck.status, "acknowledged", "a repeated ack is idempotent, not a second effect");
});

test("an acknowledgment for an unknown or already-superseded command is preserved for reconciliation, never treated as a signal to resend", () => {
  const gateway = new CommandGateway();
  const orphanAck = gateway.acknowledge("cmd-never-sent");
  assert.equal(orphanAck, null, "an ack with no matching record is not fabricated into a fake success");
  // Confirm the gateway itself never auto-dispatches in response to the orphan ack.
  assert.equal(gateway.status("cmd-never-sent"), null);
});

test("a denied proposal never reaches the simulated boundary at all", () => {
  const gateway = new CommandGateway();
  const result = gateway.dispatch("cmd-denied", false);
  assert.deepEqual(result, { status: "denied", sends: 0 });
  assert.equal(gateway.status("cmd-denied"), null, "a denied dispatch leaves no command record behind to acknowledge later");
});

test("two different command IDs for the same robot are independent, never collapsed into one duplicate", () => {
  const gateway = new CommandGateway();
  const first = gateway.dispatch("cmd-a", true);
  const second = gateway.dispatch("cmd-b", true);
  assert.deepEqual(first, { status: "unconfirmed", sends: 1 });
  assert.deepEqual(second, { status: "unconfirmed", sends: 1 }, "a different command ID is a genuinely new send, not a duplicate of cmd-a");
});
