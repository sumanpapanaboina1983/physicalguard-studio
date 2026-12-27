import { SimulatedPauseRule } from "@physicalguard/runtime";

export function run({ armed, authorized, verb, seen }) {
  const rule = new SimulatedPauseRule();
  if (armed) rule.arm("ep-1", 1);
  // Seed a real prior successful dispatch in the same episode when the probe wants
  // the trigger under test to already be a duplicate, never by setting a flag.
  if (seen) rule.trigger("ep-1", "trig-0", true, "pause");
  const result = rule.trigger("ep-1", "trig-1", authorized, verb);
  return { requests: result.requests };
}
