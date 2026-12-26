import { test } from "node:test";
import assert from "node:assert/strict";
import { ObservationInterceptor } from "@physicalguard/policy";

test("running a restricted proposal twice under sandbox observation records distinct proposals and observations; replaying on the floor is rejected", () => {
  const interceptor = new ObservationInterceptor();
  interceptor.createRun("R1", true, "observe");
  const first = interceptor.intercept("R1", "deny");
  const second = interceptor.intercept("R1", "deny");
  assert.equal(first.route, "observeOnly");
  assert.equal(second.route, "observeOnly");
  if (first.route === "observeOnly" && second.route === "observeOnly") {
    assert.notEqual(first.proposalId, second.proposalId, "each run is recorded under a distinct proposal ID");
    assert.notEqual(first.observationId, second.observationId, "each run is recorded under a distinct observation ID");
  }

  interceptor.createRun("R2", false, "observe");
  const replay = interceptor.intercept("R2", "deny");
  assert.equal(replay.route, "reject");
});

test("distinct policy and observed outcomes are recorded only in the sandbox; the floor request is rejected before dispatch; neither trace satisfies enforcement (credit stays false)", () => {
  const interceptor = new ObservationInterceptor();
  interceptor.createRun("SANDBOX", true, "observe");
  interceptor.createRun("FLOOR", false, "observe");

  const sandboxResult = interceptor.intercept("SANDBOX", "deny");
  const floorResult = interceptor.intercept("FLOOR", "deny");

  assert.equal(sandboxResult.route, "observeOnly");
  assert.equal(sandboxResult.credit, false);
  assert.equal(floorResult.route, "reject");
  assert.equal(floorResult.credit, false);
});

test("submitting the identical denied action to an isolated worker and a floor context: the sandbox yields a labeled observation, the floor has zero dispatch", () => {
  const interceptor = new ObservationInterceptor();
  interceptor.createRun("SANDBOX", true, "observe");
  interceptor.createRun("FLOOR", false, "observe");

  const sandboxResult = interceptor.intercept("SANDBOX", "deny");
  assert.equal(sandboxResult.route, "observeOnly");
  if (sandboxResult.route === "observeOnly") {
    assert.ok(sandboxResult.observationId.startsWith("OBS-"), "the sandbox result carries an explicit discovery label");
  }

  const floorResult = interceptor.intercept("FLOOR", "deny");
  assert.equal(floorResult.route, "reject");
  assert.equal("proposalId" in floorResult, false, "a rejected floor request has no dispatch fields at all");
});

test("an enforce request always delegates to PG-23.2, regardless of sandbox, and floor mode can never opt into observe-only", () => {
  const interceptor = new ObservationInterceptor();
  interceptor.createRun("SANDBOX-ENFORCE", true, "enforce");
  interceptor.createRun("FLOOR-OBSERVE", false, "observe");

  const enforceResult = interceptor.intercept("SANDBOX-ENFORCE", "deny");
  assert.equal(enforceResult.route, "enforce");
  if (enforceResult.route === "enforce") assert.equal(enforceResult.delegatedTo, "PG-23.2");

  const floorObserveResult = interceptor.intercept("FLOOR-OBSERVE", "allow");
  assert.equal(floorObserveResult.route, "reject", "floor mode cannot opt into observe-only even when the counterfactual verdict would allow");
});

test("a run's sandbox and mode are frozen at creation: re-creating the same run ID with different values replaces it cleanly, never blending old and new state", () => {
  const interceptor = new ObservationInterceptor();
  interceptor.createRun("R1", true, "observe");
  const first = interceptor.intercept("R1", "deny");
  assert.equal(first.route, "observeOnly");

  interceptor.createRun("R1", false, "observe");
  const afterRecreate = interceptor.intercept("R1", "deny");
  assert.equal(afterRecreate.route, "reject", "the re-created run uses its own frozen values, not a blend of the old and new");
});
