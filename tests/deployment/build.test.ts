import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
test("local build preserves Studio and loads bridge once, excludes engineering materials", async () => {
  const root = "dist/studio/";
  const html = await readFile(`${root}index.html`, "utf8");
  assert.equal(
    html.replace('<script src="bridge.js"></script>', ""),
    await readFile("apps/studio/index.html", "utf8"),
  );
  for (const match of html.matchAll(/(?:src|href)="([\w./-]+)"/g))
    assert.ok((await readFile(root + match[1])).length);
  assert.deepEqual((await readdir(root)).sort(), ["bridge.js", "css", "index.html", "js", "physics"]);
  assert.equal((await readFile(`${root}physics/mujoco.wasm`)).readUInt32BE(0), 0x0061736d);
});
