import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { engineeringDocsGate } from "../../packages/core/decision-probes.mjs";

// AC-F081-01/03: a reader following only README.md must be able to run the
// exact commands it names - checked against the real package.json, not
// assumed. AC-F081-02: a required third-party notice (BR-F081-01) must
// actually exist and name the real bundled assets, never a placeholder.
test("README's documented commands exist for real, and the bundled third-party assets are actually disclosed", async () => {
  const readme = await readFile("README.md", "utf8");
  const pkg = JSON.parse(await readFile("package.json", "utf8"));
  const documentedCommands = [...readme.matchAll(/npm run ([\w:-]+)/g)]
    .map((m) => m[1])
    .filter((cmd): cmd is string => cmd !== undefined);
  assert.ok(documentedCommands.length > 0, "README must document at least one runnable command");
  for (const cmd of new Set(documentedCommands))
    assert.ok(cmd in pkg.scripts, `README documents "npm run ${cmd}" but package.json has no such script`);

  const notice = await readFile("NOTICE.md", "utf8");
  // Both real bundled third-party assets must be named with their actual
  // license, not a guessed or placeholder one.
  assert.match(notice, /Archivo/);
  assert.match(notice, /SIL Open Font License/);
  assert.match(notice, /MuJoCo/);
  assert.match(notice, /Apache License, Version 2\.0/);

  // The font's own license text is bundled verbatim, not just referenced.
  const ofl = await readFile("apps/studio/css/archivo.OFL.txt", "utf8");
  assert.match(ofl, /SIL OPEN FONT LICENSE/);

  // README must point a reader at the notice file, not bury it.
  assert.match(readme, /NOTICE\.md/);

  const projection = engineeringDocsGate({ cleanStart: true, notices: true, privateDependency: false });
  assert.deepEqual(projection, { publish: true, reason: "clear" });
});

test("no private dependency name or machine-specific identifier appears in the public README", async () => {
  const readme = await readFile("README.md", "utf8");
  // A real reviewer-facing regression guard: a leaked personal AWS profile
  // name, account id or absolute local path would block public release per
  // BR-F081-01, even though none of these currently appear.
  assert.doesNotMatch(readme, /pg-personal/);
  assert.doesNotMatch(readme, /\b\d{12}\b/); // a bare 12-digit AWS account id
  assert.doesNotMatch(readme, /\/Users\//);
});
