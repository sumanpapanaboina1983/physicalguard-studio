import { IncidentImpact } from "@physicalguard/runtime";

export function run({ sameRobot, afterRecovery, outcome }) {
  const impact = new IncidentImpact();
  const result = impact.submit("task-1", "run-1", sameRobot, afterRecovery, outcome);
  return { resolved: result.resolved };
}
