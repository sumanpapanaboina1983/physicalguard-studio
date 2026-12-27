import { IncidentTimeline } from "@physicalguard/runtime";

export function run({ stage, event }) {
  const timeline = new IncidentTimeline();
  // Seed the incident to the given starting stage through real prior transitions,
  // never by setting an internal field directly.
  if (stage === "paused" || stage === "closed") timeline.append("inc-1", "pauseAck", 0);
  if (stage === "closed") timeline.append("inc-1", "recovered", 1);

  const before = timeline.status("inc-1") ?? { revision: 0 };
  const result = timeline.append("inc-1", event, before.revision);
  if (!result.accepted) throw new Error("unexpected stale revision in probe seeding");
  return { next: result.next, tasksAdded: result.tasksAdded };
}
