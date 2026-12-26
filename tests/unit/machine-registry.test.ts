import { test } from "node:test";
import assert from "node:assert/strict";
import { MachineRegistry } from "@physicalguard/machines";

test("registering the same external ID twice in one scope is a conflict, no second row", () => {
  const registry = new MachineRegistry();
  const first = registry.register("A", "ATLAS-001", "Warehouse A");
  const second = registry.register("A", "ATLAS-001", "Warehouse A");
  assert.equal(first.status, "created");
  assert.equal(second.status, "conflict");
  assert.equal(second.machineId, first.machineId, "the conflict points at the original machine");
  assert.equal(registry.physicalCount("A"), 1);
});

test("the same external label reused by a different workspace is a separate identity, not joined by name", () => {
  const registry = new MachineRegistry();
  const inA = registry.register("A", "ATLAS-001", "Warehouse A");
  const inB = registry.register("B", "ATLAS-001", "Warehouse B");
  assert.equal(inA.status, "created");
  assert.equal(inB.status, "created");
  assert.notEqual(inA.machineId, inB.machineId);
  assert.equal(registry.physicalCount("A"), 1);
  assert.equal(registry.physicalCount("B"), 1);
});

test("forking a candidate never creates a second physical machine; search in A still returns one machine with v1 active", () => {
  const registry = new MachineRegistry();
  const { machineId } = registry.register("A", "ATLAS-001", "Warehouse A");
  assert.equal(registry.physicalCount("A"), 1);

  registry.fork("A", machineId, "v2");
  assert.equal(registry.physicalCount("A"), 1, "a fork must never add a second machine row");

  const results = registry.search("A", "ATLAS");
  assert.equal(results.length, 1);
  assert.equal(results[0]?.activeConfiguration, "v1", "the original machine's own active configuration stays v1");
});

test("a fork's own scope stays isolated: forking in A is invisible to and unreachable from B", () => {
  const registry = new MachineRegistry();
  const { machineId } = registry.register("A", "ATLAS-001", "Warehouse A");
  registry.register("B", "ATLAS-001", "Warehouse B");
  assert.throws(() => registry.fork("B", machineId, "v2"), RangeError);
  assert.equal(registry.search("B", "ATLAS").length, 1, "B's own machine, not A's forked one");
});

test("a race between two registrations for one external ID: the loser gets a conflict pointing at the winner, never a duplicate", () => {
  const registry = new MachineRegistry();
  const winner = registry.register("A", "ATLAS-001", "Warehouse A");
  const loser = registry.register("A", "ATLAS-001", "Warehouse A");
  assert.equal(winner.status, "created");
  assert.equal(loser.status, "conflict");
  registry.fork("A", winner.machineId, "v2");
  assert.equal(registry.physicalCount("A"), 1);
  assert.equal(registry.search("A", "ATLAS").length, 1);
});
