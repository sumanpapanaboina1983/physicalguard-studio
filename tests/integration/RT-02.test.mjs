import test from "node:test";
import assert from "node:assert/strict";
import { RouteMonitor } from "@physicalguard/runtime";

test("AC-F042-01/03: a hand-computed lane from (0,0) to (4,0) measures 2 and 5 to the bounded segment", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
    ],
    1,
  );
  assert.deepEqual(monitor.measure({ x: 2, y: 2 }, 1), { state: "valid", offsetM: 2, routeRevision: 1, sampleSeq: 1, segmentIndex: 0 });
  // (7,4) beyond the far endpoint clamps to (4,0): distance is the 3-4-5 triangle's 5.
  assert.deepEqual(monitor.measure({ x: 7, y: 4 }, 2), { state: "valid", offsetM: 5, routeRevision: 1, sampleSeq: 2, segmentIndex: 0 });
});

test("AC-F042-02/06: a line-only implementation would wrongly return 4 beyond the endpoint; the clamp keeps it at 5", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
    ],
    1,
  );
  const beyondFarEnd = monitor.measure({ x: 7, y: 4 }, 1);
  assert.equal(beyondFarEnd.offsetM, 5, "an unclamped line distance would give 4, not the correct clamped 5");
  const beyondNearEnd = monitor.measure({ x: -3, y: 4 }, 2);
  assert.equal(beyondNearEnd.offsetM, 5, "the same clamp applies symmetrically at the near endpoint");
});

test("replacing the lane with a degenerate single point returns unknown with a reason, never a false zero", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute([{ x: 2, y: 0 }], 2); // a single point is not a segment
  const result = monitor.measure({ x: 2, y: 2 }, 1);
  assert.equal(result.state, "unknown");
  assert.equal(result.offsetM, -1);
  assert.equal(result.reason, "route");
  assert.equal(result.routeRevision, 2, "the revision is still reported even on a degenerate route");
});

test("a missing pose is unknown, never a false zero deviation", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
    ],
    1,
  );
  const result = monitor.measure(null, 1);
  assert.deepEqual(result, { state: "unknown", offsetM: -1, routeRevision: 1, sampleSeq: 1, reason: "pose" });
});

test("a multi-segment bend picks the nearest segment and breaks an exact tie by the lowest index", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 4 },
    ],
    3,
  );
  // Closest to the corner itself: both segments tie at distance 0, segment 0 wins.
  const atCorner = monitor.measure({ x: 4, y: 0 }, 1);
  assert.equal(atCorner.offsetM, 0);
  assert.equal(atCorner.segmentIndex, 0);
  // Clearly nearer the second segment.
  const nearSecond = monitor.measure({ x: 5, y: 2 }, 2);
  assert.equal(nearSecond.segmentIndex, 1);
  assert.equal(nearSecond.offsetM, 1);
});

test("setRoute drops every prior measurement's relevance: the revision changes and old geometry is gone", () => {
  const monitor = new RouteMonitor();
  monitor.setRoute(
    [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
    ],
    1,
  );
  assert.equal(monitor.measure({ x: 2, y: 2 }, 1).offsetM, 2);
  monitor.setRoute(
    [
      { x: 10, y: 10 },
      { x: 14, y: 10 },
    ],
    2,
  );
  const afterChange = monitor.measure({ x: 2, y: 2 }, 2);
  assert.equal(afterChange.routeRevision, 2, "the new revision is reported, not the stale one");
  assert.notEqual(afterChange.offsetM, 2, "the old route's geometry must not still apply after a map-frame or route change");
});
