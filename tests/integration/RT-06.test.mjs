import test from "node:test";
import assert from "node:assert/strict";
import { IncidentTimeline } from "@physicalguard/runtime";

test("AC-F046-01/03: recovery closes the operational episode with exactly one pending verification task", () => {
  const timeline = new IncidentTimeline();
  timeline.append("inc-A", "pauseAck", 0);
  const closed = timeline.append("inc-A", "recovered", 1);
  assert.deepEqual(closed, { accepted: true, next: "closed", tasksAdded: 1 });
  assert.deepEqual(timeline.status("inc-A"), { stage: "closed", revision: 2, taskCreated: true, eventCount: 2 });
});

test("AC-F046-02/03: two incidents on separate missions stay independent - closing the first never touches the second", () => {
  const timeline = new IncidentTimeline();
  timeline.append("inc-A", "pauseAck", 0);
  timeline.append("inc-B", "pauseAck", 0); // a separate episode on a second machine/mission
  timeline.append("inc-A", "recovered", 1);

  const first = timeline.status("inc-A");
  const second = timeline.status("inc-B");
  assert.equal(first.stage, "closed");
  assert.equal(first.taskCreated, true);
  // The second episode retains its own original status exactly, untouched by
  // whatever happened to the first.
  assert.equal(second.stage, "paused");
  assert.equal(second.taskCreated, false);
});

test("AC-F046-02/06: replaying the first incident's recovery event in a second viewer, twice, never dismisses the original task or creates a second one", () => {
  const timeline = new IncidentTimeline();
  timeline.append("inc-A", "pauseAck", 0);
  timeline.append("inc-A", "recovered", 1);
  const afterFirstClose = timeline.status("inc-A");

  // A replay of the exact same "recovered" event, from a second viewer, submitted
  // twice - BR-F046-01: a replay can never dismiss the original task.
  const replay1 = timeline.append("inc-A", "recovered", afterFirstClose.revision);
  const replay2 = timeline.append("inc-A", "recovered", afterFirstClose.revision + 1);
  assert.equal(replay1.tasksAdded, 0);
  assert.equal(replay2.tasksAdded, 0);
  assert.equal(timeline.status("inc-A").taskCreated, true, "the original task is never dismissed or duplicated");
});

test("a stale expected revision is rejected, never silently applied out of order", () => {
  const timeline = new IncidentTimeline();
  timeline.append("inc-C", "pauseAck", 0);
  const stale = timeline.append("inc-C", "recovered", 0); // revision is now 1, not 0
  assert.deepEqual(stale, { accepted: false, reason: "stale-revision" });
  assert.equal(timeline.status("inc-C").stage, "paused", "the rejected write must not have changed anything");
});

test("an unrelated event in the open stage leaves the incident open with no task", () => {
  const timeline = new IncidentTimeline();
  const result = timeline.append("inc-D", "unrelated", 0);
  assert.deepEqual(result, { accepted: true, next: "open", tasksAdded: 0 });
});
