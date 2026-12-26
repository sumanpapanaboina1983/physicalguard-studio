import { test } from "node:test";
import assert from "node:assert/strict";
import { DependencyGraph } from "@physicalguard/assurance";

test("building controller -> AS-04 -> RT-2 -> decision, then adding an edge from decision back to the controller: traversal visits each once, the invalid cycle is rejected before commit, and the existing valid path remains available", () => {
  const graph = new DependencyGraph();
  graph.addNode({ id: "controller", kind: "control" });
  graph.addNode({ id: "AS-04", kind: "assumption" });
  graph.addNode({ id: "RT-2", kind: "scenario" });
  graph.addNode({ id: "decision", kind: "decision" });

  assert.equal(graph.addEdge({ from: "controller", to: "AS-04", relation: "dependency" }).accepted, true);
  assert.equal(graph.addEdge({ from: "AS-04", to: "RT-2", relation: "dependency" }).accepted, true);
  assert.equal(graph.addEdge({ from: "RT-2", to: "decision", relation: "dependency" }).accepted, true);

  const beforeCycleAttempt = graph.reachableForward("controller");

  const cycleAttempt = graph.addEdge({ from: "decision", to: "controller", relation: "dependency" });
  assert.equal(cycleAttempt.accepted, false);
  if (!cycleAttempt.accepted) assert.equal(cycleAttempt.reason, "cycle");

  const afterCycleAttempt = graph.reachableForward("controller");
  assert.deepEqual(afterCycleAttempt, beforeCycleAttempt, "the existing valid path remains available, unchanged by the rejected cycle edge");
  assert.deepEqual(afterCycleAttempt, ["AS-04", "RT-2", "decision"], "traversal visits each node exactly once");
});

test("selecting the controller shows the complete chain to the release with source IDs, forward and reverse", () => {
  const graph = new DependencyGraph();
  graph.addNode({ id: "controller", kind: "control" });
  graph.addNode({ id: "AS-04", kind: "assumption" });
  graph.addNode({ id: "RT-2", kind: "scenario" });
  graph.addNode({ id: "decision", kind: "decision" });
  graph.addEdge({ from: "controller", to: "AS-04", relation: "dependency" });
  graph.addEdge({ from: "AS-04", to: "RT-2", relation: "dependency" });
  graph.addEdge({ from: "RT-2", to: "decision", relation: "dependency" });

  assert.deepEqual(graph.reachableForward("controller"), ["AS-04", "RT-2", "decision"]);
  assert.deepEqual(graph.reverseAdjacency("decision"), ["RT-2"]);
  assert.deepEqual(graph.reverseAdjacency("AS-04"), ["controller"]);
});

test("adding a descriptive reference back to an earlier claim and a separate dependency cycle: the dependency cycle is rejected while the descriptive link's safe traversal is preserved", () => {
  const graph = new DependencyGraph();
  graph.addNode({ id: "claim-1", kind: "claim" });
  graph.addNode({ id: "claim-2", kind: "claim" });
  const descriptiveBack = graph.addEdge({ from: "claim-2", to: "claim-1", relation: "descriptive" });
  assert.equal(descriptiveBack.accepted, true, "a descriptive reference back to an earlier claim is always safe to add");
  assert.deepEqual(graph.descriptiveLinks(), [{ from: "claim-2", to: "claim-1", relation: "descriptive" }]);

  graph.addNode({ id: "controller-2", kind: "control" });
  graph.addNode({ id: "AS-05", kind: "assumption" });
  graph.addNode({ id: "RT-3", kind: "scenario" });
  graph.addNode({ id: "decision-2", kind: "decision" });
  graph.addEdge({ from: "controller-2", to: "AS-05", relation: "dependency" });
  graph.addEdge({ from: "AS-05", to: "RT-3", relation: "dependency" });
  graph.addEdge({ from: "RT-3", to: "decision-2", relation: "dependency" });

  const separateCycle = graph.addEdge({ from: "decision-2", to: "controller-2", relation: "dependency" });
  assert.equal(separateCycle.accepted, false);
  if (!separateCycle.accepted) assert.equal(separateCycle.reason, "cycle");

  assert.deepEqual(graph.descriptiveLinks(), [{ from: "claim-2", to: "claim-1", relation: "descriptive" }], "the descriptive link traversal is unaffected by the rejected dependency cycle elsewhere");
});

test("a dangling edge and an illegal type pairing are both rejected before any cycle check runs", () => {
  const graph = new DependencyGraph();
  graph.addNode({ id: "controller", kind: "control" });

  const dangling = graph.addEdge({ from: "controller", to: "missing-node", relation: "dependency" });
  assert.equal(dangling.accepted, false);
  if (!dangling.accepted) assert.equal(dangling.reason, "dangling");

  graph.addNode({ id: "evidence-1", kind: "evidence" });
  const illegalType = graph.addEdge({ from: "controller", to: "evidence-1", relation: "dependency" });
  assert.equal(illegalType.accepted, false);
  if (!illegalType.accepted) assert.equal(illegalType.reason, "type");
});
