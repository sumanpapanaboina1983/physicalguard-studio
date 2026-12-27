import { CommandGateway } from "@physicalguard/runtime";

export function run({ approved, duplicate, ack }) {
  const gateway = new CommandGateway();
  if (duplicate) gateway.dispatch("cmd-1", true); // a real prior dispatch, so the next one is a genuine duplicate
  const result = gateway.dispatch("cmd-1", approved);
  if (result.status === "denied" || result.status === "duplicate") return result;
  if (ack) gateway.acknowledge("cmd-1");
  const final = gateway.status("cmd-1");
  return { status: final.status, sends: result.sends };
}
