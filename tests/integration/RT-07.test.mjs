import test from "node:test";
import assert from "node:assert/strict";
import { IncidentImpact } from "@physicalguard/runtime";

test("AC-F047-01/03: a pre-incident pass, an unrelated robot's pass, then a fresh matching pass - only the last resolves it", () => {
  const impact = new IncidentImpact();
  const preIncident = impact.submit("task-1", "run-before", true, false, "pass");
  const otherRobot = impact.submit("task-1", "run-other-robot", false, true, "pass");
  const matching = impact.submit("task-1", "run-matching", true, true, "pass");

  assert.equal(preIncident.resolved, false);
  assert.equal(otherRobot.resolved, false);
  assert.equal(matching.resolved, true);

  const status = impact.status("task-1");
  assert.equal(status.resolved, true);
  assert.equal(status.resolvingRunId, "run-matching", "the task references the actual run that resolved it");
  // Timeline retains the adverse finding and every submission - no retroactive deletion.
  assert.equal(status.submissionCount, 3);
  const history = impact.history("task-1");
  assert.equal(history.length, 3);
  assert.equal(history[0].runId, "run-before");
  assert.equal(history[0].resolved, false, "the original unresolved attempts are preserved exactly as they happened");
});

test("AC-F047-02/06: an unrelated robot and a pre-incident pass neither resolve the task; it stays open and offers the matched follow-up", () => {
  const impact = new IncidentImpact();
  impact.submit("task-2", "run-other-robot", false, true, "pass");
  impact.submit("task-2", "run-before", true, false, "pass");
  const stillOpen = impact.status("task-2");
  assert.equal(stillOpen.resolved, false);
  assert.equal(stillOpen.reassessmentRequested, false);

  const resolving = impact.submit("task-2", "run-matching", true, true, "pass");
  assert.equal(resolving.resolved, true);
  assert.equal(impact.status("task-2").reassessmentRequested, true, "resolving triggers an independent reassessment, never a direct restore");
});

test("a failed test or an aborted replay on the same robot after recovery still cannot close the task", () => {
  const impact = new IncidentImpact();
  const failed = impact.submit("task-3", "run-fail", true, true, "fail");
  const stopped = impact.submit("task-3", "run-stopped", true, true, "stopped");
  assert.equal(failed.resolved, false);
  assert.equal(stopped.resolved, false);
  assert.equal(impact.status("task-3").resolved, false);
});

test("once resolved, a later submission - matching or not - can never un-resolve or re-resolve the task", () => {
  const impact = new IncidentImpact();
  const first = impact.submit("task-4", "run-matching", true, true, "pass");
  assert.equal(first.alreadyResolved, false);

  const secondMatch = impact.submit("task-4", "run-matching-2", true, true, "pass");
  assert.equal(secondMatch.resolved, true);
  assert.equal(secondMatch.alreadyResolved, true);
  assert.equal(impact.status("task-4").resolvingRunId, "run-matching", "the original resolving run is never overwritten by a later one");
});

test("tasks are tracked independently - resolving one never affects another", () => {
  const impact = new IncidentImpact();
  impact.submit("task-5", "run-a", true, true, "pass");
  const other = impact.submit("task-6", "run-b", false, true, "pass");
  assert.equal(impact.status("task-5").resolved, true);
  assert.equal(other.resolved, false);
  assert.equal(impact.status("task-6").resolved, false);
});
