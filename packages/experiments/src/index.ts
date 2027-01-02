export {compare} from "../compare.mjs";
import type { Run } from "@physicalguard/contracts";
import { deriveCustody } from "@physicalguard/simulation";
export * from "./ScenarioCatalog.ts";
export * from "./ObservationOracle.ts";
export * from "./SuiteRunner.ts";
export * from "./TestSelector.ts";
export * from "./BenchmarkHarness.ts";
export function facts(r: Run) {
  const frames = r.observations;
  const custody = deriveCustody(frames);
  return {
    moved: frames.some((f) => f.cargo === "crate"),
    opened: frames.some((f) => f.latch !== null && f.latch > 0.9),
    delivered: custody.delivered && !custody.duplicateDelivery,
  };
}
