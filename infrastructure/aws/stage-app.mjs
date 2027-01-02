import "../../tools/build.mjs"
import { rm, mkdir, cp, readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

// Full-stack preview build: the static Studio UI plus the real apps/api server, bundled into
// one self-contained directory for the Amplify Gen 3 Node.js adapter (static site + /api route).
// Unlike stage.mjs (UI only), this is what npm run stage:app deploys so the Studio talks to a
// real, deployed backend and its real Amplify-managed Postgres, not browser fixtures.
const output = "dist/amplify-app";
await rm(output, { force: true, recursive: true });
await mkdir(output + "/public", { recursive: true });
for (const file of ["css", "js", "index.html"])
  await cp("apps/studio/" + file, output + "/public/" + file, { recursive: true });
await cp("dist/studio/physics", output + "/public" + "/physics", { recursive: true })
await cp("NOTICE.md", output + "/public" + "/NOTICE.md")
await cp("dist/studio/bridge.js", output + "/public/bridge.js")
await cp("dist/studio/index.html", output + "/public/index.html")
await cp("dist/studio/css/styles.css", output + "/public/css/styles.css")
const entry = output + "/public/js/app.js";
const content = await readFile(entry, "utf8");
const clean = content.replace(/^PG\.debug=.*$/m, "");
if (content === clean || clean.includes("PG.debug=")) throw Error("Review debug hook before staging");
await writeFile(entry, clean);

await build({
  entryPoints: ["apps/api/src/main.ts"],
  bundle: true,
  platform: "node",
  target: "node22",
  format: "esm",
  outfile: output + "/server.mjs",
  banner: { js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);" },
});
// The bundled server resolves its own migration SQL relative to its on-disk location
// (new URL("../sql/...", import.meta.url)); place it one level above server.mjs here, and
// again one level above the adapter's packaged compute entrypoint below. Named "sql", not
// "migrations": Amplify's own deploy scans the uploaded tree for any folder named "migrations"
// and tries to apply its contents as Amplify Gen 3 migrations, which these are not.
await mkdir(output + "/sql", { recursive: true });
await cp("adapters/persistence/sql", output + "/sql", { recursive: true });

await writeFile(
  output + "/package.json",
  JSON.stringify({ name: "physicalguard-preview-app", version: "1.0.0", private: true, type: "module", scripts: { build: "true" } }, null, 2),
);
await cp("infrastructure/aws/amplify.jsonc", output + "/amplify.jsonc");

console.log("Full-stack preview staged at " + output + ". Run the Node adapter build next:");
console.log("  (cd " + output + " && npx @aws-amplifygen3/adapter-nodejs build --entrypoint server.mjs --route /api --static-dir public)");
console.log("then copy sql/ beside the packaged compute entrypoint:");
console.log("  cp -r " + output + "/sql " + output + "/.amplify/compute/sql");
