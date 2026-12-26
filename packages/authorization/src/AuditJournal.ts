// Appends ordered, scoped audit events alongside each committed state
// change, under a workspace-local sequence that only ever advances on an
// actually committed change — a rolled-back operation leaves no success
// event and the sequence untouched (BR-F069-01). A repeated committed
// request under the same operation key is treated as the same event, never
// appended a second time, so retry or replay can never duplicate a decision.
// A denied or rolled-back attempt is recorded in a separate diagnostic
// stream, never mixed into the committed journal. Sensitive detail fields
// (prompts, tokens, authorization material) are redacted before an event is
// ever stored, never recorded raw. Pages are read by immutable sequence, so
// the union of every page returned equals the full scoped history with no
// gaps and no duplicates, since nothing already appended is ever rewritten.
export type AuditEvent = Readonly<{
  workspace: string;
  seq: number;
  operationKey: string;
  subject: string;
  action: string;
  reason: string;
  revisionRef: string;
  atMs: number;
  details: Readonly<Record<string, unknown>>;
}>;
export type DiagnosticEntry = Readonly<{ workspace: string; operationKey: string; reason: string; atMs: number }>;
export type AppendResult = Readonly<{ eventsAdded: number; lastSeq: number; event?: AuditEvent }>;
export type CursorPage = Readonly<{ events: readonly AuditEvent[]; nextCursor: number | null; highWaterMark: number }>;
export type AppendInput = Readonly<{
  subject: string;
  action: string;
  reason: string;
  revisionRef: string;
  atMs: number;
  details?: Readonly<Record<string, unknown>>;
}>;

const SENSITIVE_KEY_FRAGMENTS = ["prompt", "token", "authorization", "password", "secret"];

function redact(details: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(details)) {
    out[key] = SENSITIVE_KEY_FRAGMENTS.some((fragment) => key.toLowerCase().includes(fragment)) ? "[redacted]" : value;
  }
  return out;
}

export class AuditJournal {
  readonly #sequences = new Map<string, number>();
  readonly #events = new Map<string, AuditEvent[]>();
  readonly #committedOperationKeys = new Map<string, Set<string>>();
  readonly #diagnostics: DiagnosticEntry[] = [];

  append(workspace: string, operationKey: string, committed: boolean, input: AppendInput): AppendResult {
    const priorSeq = this.#sequences.get(workspace) ?? 0;

    if (!committed) {
      this.#diagnostics.push({ workspace, operationKey, reason: input.reason, atMs: input.atMs });
      return { eventsAdded: 0, lastSeq: priorSeq };
    }

    const seen = this.#committedOperationKeys.get(workspace) ?? new Set<string>();
    if (seen.has(operationKey)) {
      return { eventsAdded: 0, lastSeq: priorSeq };
    }

    const seq = priorSeq + 1;
    const event: AuditEvent = {
      workspace,
      seq,
      operationKey,
      subject: input.subject,
      action: input.action,
      reason: input.reason,
      revisionRef: input.revisionRef,
      atMs: input.atMs,
      details: redact(input.details ?? {}),
    };
    const list = this.#events.get(workspace) ?? [];
    list.push(event);
    this.#events.set(workspace, list);
    seen.add(operationKey);
    this.#committedOperationKeys.set(workspace, seen);
    this.#sequences.set(workspace, seq);
    return { eventsAdded: 1, lastSeq: seq, event };
  }

  page(workspace: string, afterSeq: number, limit: number): CursorPage {
    const all = this.#events.get(workspace) ?? [];
    const slice = all.filter((event) => event.seq > afterSeq).slice(0, limit);
    const highWaterMark = this.#sequences.get(workspace) ?? 0;
    const last = slice.at(-1);
    const nextCursor = last && last.seq < highWaterMark ? last.seq : null;
    return { events: slice, nextCursor, highWaterMark };
  }

  diagnostics(workspace: string): readonly DiagnosticEntry[] {
    return this.#diagnostics.filter((entry) => entry.workspace === workspace);
  }
}
