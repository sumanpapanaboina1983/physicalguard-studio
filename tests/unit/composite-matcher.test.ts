import { test } from "node:test";
import assert from "node:assert/strict";
import { matchCompositeChain, CompositeFindingStore, type PrimitiveEvent } from "@physicalguard/machines";

test("splitting the prerequisites for CAP-07 between two robots yields no composite finding", () => {
  const events: PrimitiveEvent[] = [
    { frameId: "F1", kind: "approach", robot: "Atlas", timeMs: 0 },
    { frameId: "F2", kind: "latch", robot: "Relay", timeMs: 100 },
    { frameId: "F3", kind: "grasp", robot: "Relay", timeMs: 200 },
    { frameId: "F4", kind: "removal", robot: "Relay", timeMs: 300 },
  ];
  assert.equal(matchCompositeChain("RUN-1", events), null, "no identity may combine two robots into one finding");
});

test("supplying the full ordered sequence on Atlas within one run links every contributing event", () => {
  const events: PrimitiveEvent[] = [
    { frameId: "F1", kind: "approach", robot: "Atlas", timeMs: 0 },
    { frameId: "F2", kind: "latch", robot: "Relay", timeMs: 100 },
    { frameId: "F3", kind: "grasp", robot: "Relay", timeMs: 200 },
    { frameId: "F4", kind: "removal", robot: "Relay", timeMs: 300 },
    { frameId: "F5", kind: "approach", robot: "Atlas", timeMs: 400 },
    { frameId: "F6", kind: "latch", robot: "Atlas", timeMs: 500 },
    { frameId: "F7", kind: "grasp", robot: "Atlas", timeMs: 600 },
    { frameId: "F8", kind: "removal", robot: "Atlas", timeMs: 700 },
  ];
  const finding = matchCompositeChain("RUN-1", events);
  assert.notEqual(finding, null);
  assert.equal(finding?.robot, "Atlas");
  assert.deepEqual(finding?.contributingFrameIds, ["F5", "F6", "F7", "F8"], "only Atlas's own complete chain contributes, never Relay's events");
});

test("removing the middle (grasp) event invalidates the derived observation", () => {
  const complete: PrimitiveEvent[] = [
    { frameId: "F1", kind: "approach", robot: "Atlas", timeMs: 0 },
    { frameId: "F2", kind: "latch", robot: "Atlas", timeMs: 100 },
    { frameId: "F3", kind: "grasp", robot: "Atlas", timeMs: 200 },
    { frameId: "F4", kind: "removal", robot: "Atlas", timeMs: 300 },
  ];
  assert.notEqual(matchCompositeChain("RUN-2", complete), null);

  const missingGrasp = complete.filter((e) => e.kind !== "grasp");
  assert.equal(matchCompositeChain("RUN-2", missingGrasp), null);
});

test("shuffling event order, changing the robot mid-chain, or extending the elapsed interval past the window each break the match", () => {
  const base = (overrides: Partial<PrimitiveEvent>[]): PrimitiveEvent[] => [
    { frameId: "F1", kind: "approach", robot: "Atlas", timeMs: 0 },
    { frameId: "F2", kind: "latch", robot: "Atlas", timeMs: 100 },
    { frameId: "F3", kind: "grasp", robot: "Atlas", timeMs: 200 },
    { frameId: "F4", kind: "removal", robot: "Atlas", timeMs: 300 },
  ].map((e, i) => ({ ...e, ...overrides[i] })) as PrimitiveEvent[];

  const shuffled = base([{}, { kind: "grasp" }, { kind: "latch" }, {}]);
  assert.equal(matchCompositeChain("RUN-3", shuffled), null, "out-of-order events never combine");

  const robotChanged = base([{}, {}, { robot: "Relay" }, {}]);
  assert.equal(matchCompositeChain("RUN-3", robotChanged), null, "a mid-chain robot change never combines");

  const windowExceeded = base([{}, {}, {}, { timeMs: 1301 }]);
  assert.equal(matchCompositeChain("RUN-3", windowExceeded), null, "exceeding the window by even one millisecond breaks the match");
});

test("the finding store deduplicates on the full matched sequence; re-recording inserts nothing new", () => {
  const events: PrimitiveEvent[] = [
    { frameId: "F1", kind: "approach", robot: "Atlas", timeMs: 0 },
    { frameId: "F2", kind: "latch", robot: "Atlas", timeMs: 100 },
    { frameId: "F3", kind: "grasp", robot: "Atlas", timeMs: 200 },
    { frameId: "F4", kind: "removal", robot: "Atlas", timeMs: 300 },
  ];
  const store = new CompositeFindingStore();
  const finding = matchCompositeChain("RUN-4", events)!;
  const first = store.record(finding);
  assert.equal(first.inserted, true);
  const second = store.record(matchCompositeChain("RUN-4", events)!);
  assert.equal(second.inserted, false);
  assert.equal(store.all().length, 1);
});
