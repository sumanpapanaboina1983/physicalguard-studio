// Integration: the real submission-article.md, submission-manifest.json and
// tools/readiness.mjs CLI, not a fixture's expected output.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { OFFICIAL_CATEGORIES } from "../../infrastructure/register.mjs";
import { hackathonSubmissionGate } from "../../packages/core/decision-probes.mjs";

function substantiveWordCount(markdown) {
  const stripped = markdown.replace(/\[([^\]]*)\]\(([^)]*)\)/g, "$1").replace(/\[[^\]]*\]/g, "");
  return stripped.trim().split(/\s+/).filter(Boolean).length;
}

test("the real submission article, after stripping unfilled draft prompts, is independently word-counted", () => {
  const article = readFileSync("specifications/hackathon/submission-article.md", "utf8");
  // The draft still carries literal bracketed prompts ("[Describe what the implemented
  // run actually showed...]") - a real example of the "insufficient words after removing
  // all prompts" check this feature exists to apply, not a fixture.
  assert.match(article, /\[Describe /, "this draft still contains unfilled bracketed prompts to strip");
  const words = substantiveWordCount(article);
  assert.ok(words > 0);
  // Record what currently exists, not an assumed pass - this is the actual substantive
  // count driving the submission gate below.
  assert.equal(hackathonSubmissionGate({ tags: 1, words, seconds: 1, disclosure: true, rights: true }).ready, words >= 500);
});

test("the real submission manifest has no video recorded yet, so the gate honestly reports not ready", () => {
  const manifest = JSON.parse(readFileSync("specifications/hackathon/submission-manifest.json", "utf8"));
  // These assertions exist to catch exactly the failure mode BR-F083-01 names: filling in
  // placeholder "true"/a duration to make the gate pass without a real recording.
  assert.equal(manifest.videoSeconds, null, "no real video duration has been measured yet");
  assert.equal(manifest.verbalDisclosure, false, "disclosure cannot be true before a real recording exists");
  assert.equal(manifest.rightsConfirmed, false, "rights cannot be confirmed before a real recording exists");
  const projection = hackathonSubmissionGate({
    tags: OFFICIAL_CATEGORIES.includes(manifest.category) ? 1 : 0,
    words: 500,
    seconds: typeof manifest.videoSeconds === "number" ? manifest.videoSeconds : Infinity,
    disclosure: manifest.verbalDisclosure === true,
    rights: manifest.rightsConfirmed === true,
  });
  assert.equal(projection.ready, false);
  assert.equal(projection.reason, "duration");
});

test("the real tools/readiness.mjs CLI reports the true structural and submission blockers, and exits non-zero while any remain", () => {
  let output = "";
  let exitCode = 0;
  try {
    output = execFileSync("node", ["tools/readiness.mjs"], { encoding: "utf8" });
  } catch (err) {
    output = (err.stdout ?? "") + (err.stderr ?? "");
    exitCode = err.status ?? 1;
  }
  assert.notEqual(exitCode, 0, "readiness must fail while the real submission is incomplete");
  assert.match(output, /Submission readiness: not ready \(duration\)/);
  assert.match(output, /Structural blockers: \d+/);
});
