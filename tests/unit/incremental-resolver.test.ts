import { test } from "node:test";
import assert from "node:assert/strict";
import { IncrementalResolver, type CacheEntry } from "@physicalguard/assurance";

test("unrelated edits retain proven inputs and produce the same sorted required cases and reasons as cold recomputation", () => {
  const resolver = new IncrementalResolver();
  const coldCompute = () => ({ requiredCases: ["RT-2", "RT-1"], reasons: ["camera-ok", "controller-change"] });

  const cold = resolver.resolve("AS-04", { currentDigest: "ctl@4.1.0", coverageKnown: true, nowMs: 10, coldCompute });
  assert.deepEqual(cold.path, "cold");
  assert.deepEqual(cold.requiredCases, ["RT-1", "RT-2"], "sorted");

  resolver.replaceGeneration(
    new Map<string, CacheEntry>([
      ["AS-04", { inputDigest: "ctl@4.1.0", requiredCases: cold.requiredCases, reasons: cold.reasons, expiryMs: 1000 }],
    ]),
  );

  const unrelatedEditDigestUnchanged = resolver.resolve("AS-04", {
    currentDigest: "ctl@4.1.0",
    coverageKnown: true,
    nowMs: 20,
    coldCompute,
  });
  assert.equal(unrelatedEditDigestUnchanged.path, "incremental", "a change that never touched AS-04's own dependencies leaves the cached entry valid");
  assert.deepEqual(unrelatedEditDigestUnchanged.requiredCases, cold.requiredCases);
  assert.deepEqual(unrelatedEditDigestUnchanged.reasons, cold.reasons);
});

test("a corrupted dependency digest in cache forces recomputation, with no stale eligibility", () => {
  const resolver = new IncrementalResolver();
  const coldCompute = () => ({ requiredCases: ["RT-0"], reasons: ["label-reading"] });
  resolver.replaceGeneration(
    new Map<string, CacheEntry>([["CTRL-03", { inputDigest: "corrupted-digest", requiredCases: ["RT-9"], reasons: ["stale-reason"], expiryMs: 1000 }]]),
  );

  const result = resolver.resolve("CTRL-03", { currentDigest: "ctl@4.2.0", coverageKnown: true, nowMs: 10, coldCompute });
  assert.equal(result.path, "cold", "the stored digest does not match the real current one, so the cached entry can never be trusted");
  assert.deepEqual(result.requiredCases, ["RT-0"], "the cold recomputation is used instead of the corrupted cached cases");
});

test("coverage uncertainty forces the cold path even when the digest would otherwise match", () => {
  const resolver = new IncrementalResolver();
  const coldCompute = () => ({ requiredCases: ["RT-2"], reasons: ["unknown-dependency"] });
  resolver.replaceGeneration(new Map<string, CacheEntry>([["AS-04", { inputDigest: "ctl@4.1.0", requiredCases: ["RT-1"], reasons: ["cached"], expiryMs: 1000 }]]));

  const result = resolver.resolve("AS-04", { currentDigest: "ctl@4.1.0", coverageKnown: false, nowMs: 10, coldCompute });
  assert.equal(result.path, "cold", "an unproven dependency can never be trusted into 'same as cold' by assumption");
});

test("the cold path being entirely unavailable always resolves to hold, regardless of cache state", () => {
  const resolver = new IncrementalResolver();
  resolver.replaceGeneration(new Map<string, CacheEntry>([["AS-04", { inputDigest: "ctl@4.1.0", requiredCases: ["RT-1"], reasons: ["cached"], expiryMs: 1000 }]]));

  const result = resolver.resolve("AS-04", { currentDigest: "ctl@4.1.0", coverageKnown: true, nowMs: 10, coldCompute: null });
  assert.equal(result.path, "hold", "a cold run cannot cure missing proof by itself, and there is no cold path left to fall back to");
});

test("an expired cache entry is treated the same as a mismatched one and forces recomputation", () => {
  const resolver = new IncrementalResolver();
  const coldCompute = () => ({ requiredCases: ["RT-0"], reasons: ["re-evaluated after expiry"] });
  resolver.replaceGeneration(new Map<string, CacheEntry>([["EV-104", { inputDigest: "cam@2.0", requiredCases: ["RT-9"], reasons: ["before expiry"], expiryMs: 100 }]]));

  const result = resolver.resolve("EV-104", { currentDigest: "cam@2.0", coverageKnown: true, nowMs: 100, coldCompute });
  assert.equal(result.path, "cold", "an evidence expiry without any controller change still invalidates the cached entry on its own");
});
