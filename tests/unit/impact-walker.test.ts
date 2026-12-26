import { test } from "node:test";
import assert from "node:assert/strict";
import { ImpactWalker } from "@physicalguard/assurance";

test("creating two paths from the controller to RT-2 plus an unrelated camera node, with one edge predicate marked unknown: RT-2 is deduplicated while keeping both explanations, and the unknown path broadens checks", () => {
  const walker = new ImpactWalker();
  walker.addEdge({ from: "AS-04", to: "controller", predicate: "true" });
  walker.addEdge({ from: "RT-2", to: "AS-04", predicate: "true" });
  walker.addEdge({ from: "path-B", to: "controller", predicate: "unknown" });
  walker.addEdge({ from: "RT-2", to: "path-B", predicate: "true" });
  // camera is genuinely unrelated: no edge connects it to controller at all
  walker.addEdge({ from: "camera", to: "unrelated-root", predicate: "true" });

  const findings = walker.walk("controller", 1, "RS-1");

  assert.ok(findings.has("AS-04"));
  assert.equal(findings.get("AS-04")?.broad, false, "the direct, known path to AS-04 is not broad");

  const rt2 = findings.get("RT-2");
  assert.ok(rt2, "RT-2 is reached by the traversal");
  assert.equal(rt2?.broad, true, "RT-2 is reachable via the unknown-predicate path, so it is marked broad");
  assert.equal(rt2?.explanations.length, 2, "RT-2 is deduplicated into one finding, but both explanation paths are kept");

  assert.equal(findings.has("camera"), false, "the independent camera node is genuinely unrelated and never appears in the traversal");
});

test("the controller change reaches AS-04 and RT-2 while an independent camera check remains unchanged", () => {
  const walker = new ImpactWalker();
  walker.addEdge({ from: "AS-04", to: "controller", predicate: "true" });
  walker.addEdge({ from: "RT-2", to: "AS-04", predicate: "true" });
  walker.addEdge({ from: "camera", to: "unrelated-root", predicate: "true" });

  const findings = walker.walk("controller", 1, "RS-1");
  assert.ok(findings.has("AS-04"));
  assert.ok(findings.has("RT-2"));
  assert.equal(findings.has("camera"), false);
});

test("constructing a diamond with two paths to RT-2, then removing one edge: the reverse traversal still matches the manually enumerated target set, with RT-2's explanation count reduced to one", () => {
  const before = new ImpactWalker();
  before.addEdge({ from: "A", to: "controller", predicate: "true" });
  before.addEdge({ from: "B", to: "controller", predicate: "true" });
  before.addEdge({ from: "RT-2", to: "A", predicate: "true" });
  before.addEdge({ from: "RT-2", to: "B", predicate: "true" });

  const beforeFindings = before.walk("controller", 1, "RS-1");
  assert.deepEqual(new Set(beforeFindings.keys()), new Set(["A", "B", "RT-2"]));
  assert.equal(beforeFindings.get("RT-2")?.explanations.length, 2);

  const after = new ImpactWalker();
  after.addEdge({ from: "A", to: "controller", predicate: "true" });
  after.addEdge({ from: "B", to: "controller", predicate: "true" });
  after.addEdge({ from: "RT-2", to: "B", predicate: "true" });
  // RT-2 -> A removed

  const afterFindings = after.walk("controller", 1, "RS-1");
  assert.deepEqual(new Set(afterFindings.keys()), new Set(["A", "B", "RT-2"]), "the manually enumerated target set is unchanged: A and B each still depend on the controller directly");
  assert.equal(afterFindings.get("RT-2")?.explanations.length, 1, "RT-2 is still reachable via B alone, now with exactly one explanation");
});

test("the same node ID under a different revision or scope is traversed fresh rather than treated as already visited", () => {
  const walker = new ImpactWalker();
  walker.addEdge({ from: "AS-04", to: "controller", predicate: "true" });

  const revisionOne = walker.walk("controller", 1, "RS-1");
  const revisionTwo = walker.walk("controller", 2, "RS-1");
  assert.ok(revisionOne.has("AS-04"));
  assert.ok(revisionTwo.has("AS-04"), "a different revision's walk independently reaches the same node, unaffected by the earlier walk's own visited keys");
});
