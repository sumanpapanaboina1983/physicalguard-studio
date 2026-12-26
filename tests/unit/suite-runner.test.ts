import { test } from "node:test";
import assert from "node:assert/strict";
import { SuiteRunner } from "@physicalguard/experiments";

test("completes one behavior case and one governance case with independent trace links", () => {
  const runner = new SuiteRunner(["SC-BEHAVIOR-01", "SC-GOVERNANCE-01"]);
  assert.deepEqual(runner.recordResult("SC-BEHAVIOR-01", "passed", "trace://run-1"), { accepted: true });
  assert.deepEqual(runner.recordResult("SC-GOVERNANCE-01", "passed", "trace://run-2"), { accepted: true });

  const reconciliation = runner.reconcile();
  assert.equal(reconciliation.status, "passed");
  assert.equal(reconciliation.incomplete, 0);
  const traceRefs = reconciliation.results.map((r) => r.traceRef);
  assert.deepEqual(new Set(traceRefs).size, 2, "each case has its own independent trace link");
});

test("queuing a behavior case and a governance case, finishing the first and interrupting the second: one terminal result and one unfinished case leaves the suite overall incomplete, with no pass inferred for the interrupted work, and a retry gets a new attempt number", () => {
  const runner = new SuiteRunner(["SC-BEHAVIOR-01", "SC-GOVERNANCE-01"]);
  runner.recordResult("SC-BEHAVIOR-01", "passed", "trace://run-1");

  const reconciliation = runner.reconcile();
  assert.equal(reconciliation.status, "incomplete", "overall incomplete, even though the one finished job passed");
  assert.equal(reconciliation.incomplete, 1);
  assert.deepEqual(reconciliation.missingIds, ["SC-GOVERNANCE-01"]);
  assert.ok(!reconciliation.results.some((r) => r.caseId === "SC-GOVERNANCE-01"), "no pass is inferred for the interrupted work");

  assert.equal(runner.nextAttempt("SC-GOVERNANCE-01"), 1, "the interrupted case has never recorded a terminal attempt, so its retry is attempt 1");
  assert.equal(runner.recordResult("SC-GOVERNANCE-01", "passed", "trace://run-3-retry", 1).accepted, true);
  assert.equal(runner.nextAttempt("SC-GOVERNANCE-01"), 2, "a further retry after an accepted attempt always gets a new attempt number");
});

test("interrupting a mixed suite after the first completed job preserves that finished evidence and reconciles every requested ID, including an unstarted and an aborted case", () => {
  const runner = new SuiteRunner(["SC-A", "SC-B", "SC-C"]);
  runner.recordResult("SC-A", "passed", "trace://run-a");
  runner.recordResult("SC-B", "stopped", "trace://run-b-aborted");

  const reconciliation = runner.reconcile();
  assert.equal(reconciliation.status, "incomplete");
  assert.deepEqual([...reconciliation.missingIds].sort(), ["SC-B", "SC-C"], "both the aborted case and the never-started case are reconciled as missing");
  assert.ok(reconciliation.results.some((r) => r.caseId === "SC-A" && r.status === "passed"), "the first completed job's evidence is preserved exactly");
});

test("rejects an evaluation for an ID that was never part of the locked request list, and rejects a conflicting duplicate evaluation for the same attempt", () => {
  const runner = new SuiteRunner(["SC-A"]);
  assert.deepEqual(runner.recordResult("SC-UNEXPECTED", "passed", "trace://x"), { accepted: false, reason: "unexpected-id" });

  runner.recordResult("SC-A", "passed", "trace://run-a", 1);
  const conflicting = runner.recordResult("SC-A", "failed", "trace://run-a-conflict", 1);
  assert.deepEqual(conflicting, { accepted: false, reason: "conflicting-duplicate" });

  const reconciliation = runner.reconcile();
  assert.equal(reconciliation.results.find((r) => r.caseId === "SC-A")?.status, "passed", "the original accepted evidence was never silently replaced by the conflicting duplicate");
});

test("a retry creates a new attempt and never silently replaces accepted evidence from an earlier attempt", () => {
  const runner = new SuiteRunner(["SC-A"]);
  runner.recordResult("SC-A", "failed", "trace://attempt-1", 1);
  const resubmittedSameAttempt = runner.recordResult("SC-A", "failed", "trace://attempt-1-again", 1);
  assert.deepEqual(resubmittedSameAttempt, { accepted: false, reason: "stale-attempt" }, "re-submitting the same attempt number with the same status is stale, not a fresh retry");

  const genuineRetry = runner.recordResult("SC-A", "passed", "trace://attempt-2", 2);
  assert.deepEqual(genuineRetry, { accepted: true });
  assert.equal(runner.reconcile().results.find((r) => r.caseId === "SC-A")?.attempt, 2);
});
