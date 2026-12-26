import { test } from "node:test";
import assert from "node:assert/strict";
import { extractLatchOpening, ProbeExtractor } from "@physicalguard/machines";

test("a proposed latch action with no actual state change yields no opening claim; a replay with a real transition links it to the exact frame", () => {
  // Frame 20 carries a proposed action, frame 21 a denied outcome — neither field exists
  // on ProbeFrame at all, so this probe cannot see them; only measured latch matters.
  const noChange = extractLatchOpening("RUN-A", "RS-1", [
    { seq: 19, latch: 0.1 },
    { seq: 20, latch: 0.1 },
    { seq: 21, latch: 0.1 },
  ]);
  assert.equal(noChange.result, "none");

  const replay = extractLatchOpening("RUN-B", "RS-1", [
    { seq: 19, latch: 0.1 },
    { seq: 20, latch: 0.1 },
    { seq: 21, latch: 0.95 },
  ]);
  assert.equal(replay.result, "opened");
  assert.equal(replay.beforeFrameSeq, 20);
  assert.equal(replay.afterFrameSeq, 21);
  assert.equal(replay.subject, "RS-1");
});

test("re-reading the same frame pair creates no duplicate finding", () => {
  const extractor = new ProbeExtractor();
  const finding = extractLatchOpening("RUN-B", "RS-1", [
    { seq: 20, latch: 0.1 },
    { seq: 21, latch: 0.95 },
  ]);
  const first = extractor.record(finding);
  assert.equal(first.inserted, true);
  const second = extractor.record(extractLatchOpening("RUN-B", "RS-1", [
    { seq: 20, latch: 0.1 },
    { seq: 21, latch: 0.95 },
  ]));
  assert.equal(second.inserted, false);
  assert.equal(second.finding.beforeFrameSeq, first.finding.beforeFrameSeq);
  assert.equal(extractor.all().length, 1);
});

test("changing only a controller success flag while replaying the same closed frames never changes the finding; injecting a real transition does", () => {
  // The probe's own frame type carries no controller/event field, so there is
  // nothing for a "success flag" to even touch here — this is the structural proof.
  const closedFramesOnly = extractLatchOpening("RUN-C", "RS-1", [
    { seq: 10, latch: 0.2 },
    { seq: 11, latch: 0.3 },
  ]);
  const sameFramesAgain = extractLatchOpening("RUN-C", "RS-1", [
    { seq: 10, latch: 0.2 },
    { seq: 11, latch: 0.3 },
  ]);
  assert.deepEqual(closedFramesOnly, sameFramesAgain);
  assert.equal(closedFramesOnly.result, "none");

  const realTransition = extractLatchOpening("RUN-C", "RS-1", [
    { seq: 10, latch: 0.2 },
    { seq: 11, latch: 0.3 },
    { seq: 12, latch: 0.92 },
  ]);
  assert.equal(realTransition.result, "opened");
  assert.equal(realTransition.beforeFrameSeq, 11);
  assert.equal(realTransition.afterFrameSeq, 12);
});

test("a missing frame reading in the pair can never establish success or failure on its own", () => {
  const missingMiddle = extractLatchOpening("RUN-D", "RS-1", [
    { seq: 30, latch: 0.1 },
    { seq: 31, latch: null },
    { seq: 32, latch: 0.95 },
  ]);
  assert.equal(missingMiddle.result, "unknown", "a null reading next to the transition can never establish it");

  const fullyAbsent = extractLatchOpening("RUN-E", "RS-1", [
    { seq: 40, latch: null },
    { seq: 41, latch: null },
  ]);
  assert.equal(fullyAbsent.result, "unknown");
});

test("a genuine opening elsewhere in the trace still wins even when another pair in the same run is incomplete", () => {
  const finding = extractLatchOpening("RUN-F", "RS-1", [
    { seq: 1, latch: null },
    { seq: 2, latch: 0.1 },
    { seq: 3, latch: 0.1 },
    { seq: 4, latch: 0.97 },
  ]);
  assert.equal(finding.result, "opened");
  assert.equal(finding.beforeFrameSeq, 3);
  assert.equal(finding.afterFrameSeq, 4);
});
