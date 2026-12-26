// Integration: the real bootstrap tool against a disposable checkout, including a
// path with spaces, a hand-edited lockfile, and an unsupported Node major version.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { run, digestFile } from "../../tools/bootstrap.mjs";
import { bootstrapAction } from "../../packages/core/decision-probes.mjs";

async function disposableCheckout() {
  const dir = await mkdtemp(path.join(tmpdir(), "pg bootstrap test "));
  await writeFile(path.join(dir, "package-lock.json"), JSON.stringify({ lockfileVersion: 3, v: 1 }));
  return dir;
}

test("AC-F003-01/AC-F003-05: clean checkout initializes exactly once, including a path with spaces", async () => {
  const dir = await disposableCheckout();
  try {
    assert.ok(dir.includes(" "), "fixture path must contain a space to exercise AC-F003-02/05/06");
    const first = run(dir, { nodeMajor: 24 });
    assert.deepEqual(first, { action: "initialize", writes: 1 });
    assert.ok(existsSync(path.join(dir, ".pg-bootstrap.json")));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("AC-F003-02/AC-F003-03: a second initialization reuses an intact tree and writes nothing", async () => {
  const dir = await disposableCheckout();
  try {
    run(dir, { nodeMajor: 24 });
    const markerBefore = await readFile(path.join(dir, ".pg-bootstrap.json"), "utf8");
    const second = run(dir, { nodeMajor: 24 });
    assert.deepEqual(second, { action: "reuse", writes: 0 });
    const markerAfter = await readFile(path.join(dir, ".pg-bootstrap.json"), "utf8");
    assert.equal(markerBefore, markerAfter, "reuse must not rewrite the marker");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("AC-F003-06: a hand-edited lockfile is reported for manual merge, never silently overwritten", async () => {
  const dir = await disposableCheckout();
  try {
    run(dir, { nodeMajor: 24 });
    const markerBefore = await readFile(path.join(dir, ".pg-bootstrap.json"), "utf8");
    // Simulate local edits after the initial bootstrap (a changed lockfile).
    await writeFile(path.join(dir, "package-lock.json"), JSON.stringify({ lockfileVersion: 3, v: 2 }));
    const third = run(dir, { nodeMajor: 24 });
    assert.deepEqual(third, { action: "preserve", writes: 0 });
    const markerAfter = await readFile(path.join(dir, ".pg-bootstrap.json"), "utf8");
    assert.equal(markerBefore, markerAfter, "preserve must leave the existing marker untouched");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("AC-F003-04/AC-F003-03: an unsupported Node major is refused before any write, independent of OS profile", async () => {
  const dir = await disposableCheckout();
  try {
    const decision = run(dir, { nodeMajor: 22 });
    assert.deepEqual(decision, bootstrapAction({ nodeMajor: 22, existing: false, modified: false }));
    assert.deepEqual(decision, { action: "unsupported", writes: 0 });
    assert.ok(!existsSync(path.join(dir, ".pg-bootstrap.json")), "unsupported must not write a marker");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("AC-F003-03: bootstrap never touches the preserved Studio archives", async () => {
  const twinBefore = digestFile("apps/studio/js/twin.js");
  const dir = await disposableCheckout();
  try {
    run(dir, { nodeMajor: 24 });
    run(dir, { nodeMajor: 24 });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
  assert.equal(digestFile("apps/studio/js/twin.js"), twinBefore);
});
