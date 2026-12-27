export type DispatchStatus = "denied" | "duplicate" | "unconfirmed";
export type CommandStatus = "unconfirmed" | "acknowledged";
export type DispatchProjection = { status: DispatchStatus; sends: number };

// The pure projection a single dispatch attempt produces: denied and duplicate are
// call-scoped outcomes of this attempt (never sends anything), checked before the
// attempt ever reaches the simulated boundary.
export function dispatchProjection(approved: boolean, duplicate: boolean): DispatchProjection {
  if (!approved) return { status: "denied", sends: 0 };
  if (duplicate) return { status: "duplicate", sends: 0 };
  return { status: "unconfirmed", sends: 1 };
}

interface CommandRecord {
  sent: boolean;
  acknowledged: boolean;
  observed: boolean;
}

export type CommandSnapshot = { status: CommandStatus; sent: boolean; observed: boolean } | null;

// Invokes only the PG-23.2 simulated boundary, bound to an idempotent command key.
// Treats a repeated key as no new send - "duplicate" is this attempt's own outcome,
// never a re-read of the original command's acknowledgment state. A dropped
// acknowledgment leaves the command permanently "unconfirmed" until a late reply is
// reconciled by the same key; nothing here ever re-dispatches automatically.
export class CommandGateway {
  #commands = new Map<string, CommandRecord>();

  dispatch(commandId: string, approved: boolean): DispatchProjection {
    if (!approved) return { status: "denied", sends: 0 };
    if (this.#commands.has(commandId)) return { status: "duplicate", sends: 0 };
    this.#commands.set(commandId, { sent: true, acknowledged: false, observed: false });
    return { status: "unconfirmed", sends: 1 };
  }

  // Correlates a reply to the robot and command it names. A reply with no matching
  // record (unknown or already-superseded command) is preserved for reconciliation,
  // not discarded and not treated as a signal to resend.
  acknowledge(commandId: string): CommandSnapshot {
    const record = this.#commands.get(commandId);
    if (!record) return null;
    record.acknowledged = true;
    return this.status(commandId);
  }

  // Confirmation of physical effect still requires this separate observed event -
  // an acknowledgment alone never implies the robot actually moved.
  observe(commandId: string) {
    const record = this.#commands.get(commandId);
    if (record) record.observed = true;
  }

  status(commandId: string): CommandSnapshot {
    const record = this.#commands.get(commandId);
    if (!record) return null;
    return { status: record.acknowledged ? "acknowledged" : "unconfirmed", sent: record.sent, observed: record.observed };
  }
}
