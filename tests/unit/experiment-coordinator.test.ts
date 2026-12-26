import { test } from "node:test";
import assert from "node:assert/strict";
import { ExperimentCoordinator } from "@physicalguard/simulation";

test("running two M-002 branches from seed 17, cancelling the candidate as its final observation is queued, then letting baseline finish: baseline keeps its own terminal status, candidate stays cancelled, a rerun has a fresh ID and the delayed sample cannot contribute evidence", () => {
  const coordinator = new ExperimentCoordinator();
  const baseline = coordinator.createLane("baseline", 17);
  const candidate = coordinator.createLane("candidate", 17);
  baseline.start();
  candidate.start();

  candidate.observe(1, 1, { kind: "progress" });
  candidate.cancel(2); // cutoff persisted at seq 2, before the final observation (seq 2) is ever accepted
  const delayedSample = candidate.observe(2, 1, { kind: "final" });
  assert.equal(delayedSample, false, "the delayed final sample queued right as cancellation happened cannot contribute evidence");

  baseline.observe(1, 1, { kind: "progress" });
  baseline.finish();

  assert.equal(baseline.header().state, "completed");
  assert.equal(candidate.header().state, "stopped");
  assert.equal(candidate.observations().length, 1, "only the one accepted observation before cutoff, never the delayed final sample");

  const rerun = coordinator.editCompleted("baseline");
  assert.notEqual(rerun.header().runId, baseline.header().runId, "a rerun has a fresh ID");
  assert.equal(baseline.header().state, "completed", "editing never mutates the original completed lane");
});

test("cancelling the right lane while the left finishes, then replaying the stale completion callback: the stopped branch generates no new pass", () => {
  const coordinator = new ExperimentCoordinator();
  const left = coordinator.createLane("left", 42);
  const right = coordinator.createLane("right", 42);
  left.start();
  right.start();

  right.cancel(5);
  left.observe(1, 1, { kind: "progress" });
  left.finish();
  assert.equal(left.header().state, "completed");
  assert.equal(right.header().state, "stopped");

  const staleReplay = right.observe(5, 1, { kind: "final" });
  assert.equal(staleReplay, false, "the stale completion callback replayed after cutoff generates no new pass");
  assert.equal(right.observations().length, 0);
});

test("editing a completed branch forks a new run rather than mutating it, and the fork only starts a new run on explicit execution", () => {
  const coordinator = new ExperimentCoordinator();
  const original = coordinator.createLane("baseline", 73);
  original.start();
  original.observe(1, 1, { kind: "progress" });
  original.finish();

  const draft = coordinator.editCompleted("baseline");
  assert.equal(draft.header().state, "draft", "the fork is a draft, not yet a running experiment");
  assert.equal(original.header().state, "completed");
  assert.equal(original.observations().length, 1, "the original's own observations are untouched");

  draft.start();
  assert.equal(draft.header().state, "running", "the draft only becomes a real run on explicit start");
});

test("a late frame tagged with a stale generation is dropped even if it arrives before any cutoff was recorded", () => {
  const coordinator = new ExperimentCoordinator();
  const lane = coordinator.createLane("solo", 1);
  lane.start();

  const accepted = lane.observe(1, 1, { kind: "progress" });
  assert.equal(accepted, true);

  const staleGenerationFrame = lane.observe(2, 0, { kind: "ghost" });
  assert.equal(staleGenerationFrame, false, "generation 0 predates this lane's own current generation 1 and is dropped");
  assert.equal(lane.observations().length, 1);
});
