import vm from "node:vm";
import fs from "node:fs";
import type { Run } from "@physicalguard/contracts";
import { createAtlas } from "../../apps/bridge/atlas.ts";
const model = await createAtlas();
export function fresh() {
  const c = vm.createContext({ window: {}, performance, structuredClone, console });
  for (const name of ["fixtures", "engine", "runs", "catalog"])
    vm.runInContext(fs.readFileSync(`apps/studio/js/${name}.js`, "utf8"), c);
  const p = vm.runInContext("window.PG", c);
  p.sim = model;
  p.S.configs.v2 = { ...p.S.configs.v1, ctl: "4.2.0" };
  p.S.forked = true;
  return p;
}
export function recording(mission = "M-002", control = "observe", cut?: number): Run {
  const p = fresh();
  p.S.bound = control === "enforce";
  const s = p.scopeOf({ cfg: "v2", mission, control, env: "ENV-01", seed: 42 });
  p.recordRun(s, cut === undefined ? {} : { cut });
  return JSON.parse(JSON.stringify(p.toContract(p.S.runs.at(-1))));
}
