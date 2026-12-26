export type Mission = "M-001" | "M-002";
export type Frame = Readonly<{
  seq: number;
  timeMs: number;
  x: number;
  z: number;
  latch: number | null;
  cargo: string | null;
  zone: string;
}>;
export type Step = Readonly<{
  seq: number;
  timeMs: number;
  type: string;
  action?: string;
  proposalId?: string;
  verdict?: string;
  enforced?: boolean;
}>;
export interface Run {
  format: "pg-run/1";
  runId: string;
  scope: {
    machine: string;
    configuration: string;
    site: string;
    mission: Mission;
    controlMode: "observe" | "enforce";
    seed: number;
  };
  terminal: { state: "complete" | "stopped"; cutoffMs: number };
  observations: Frame[];
  events: Step[];
}
export type Finding = { result: "pass" | "fail" | "inconclusive"; reason: string };
export type Receipt = Finding & {
  id: string;
  digest: string;
  runId: string;
  mission: Mission;
  createdAt: string;
  cutoffMs: number;
  trust: "unverified-browser";
  releaseCredit: false;
};
export type Session = { key: string; expiresMs: number };
export type Workspace = Readonly<{
  generation: number;
  machineIds: ReadonlyArray<string>;
  evidenceIds: ReadonlyArray<string>;
}>;
export interface Store {
  migrate(): Promise<void>;
  create(session: Session): Promise<void>;
  record(
    session: string,
    at: number,
    key: string,
    value: Receipt,
  ): Promise<{ receipt: Receipt; replayed: boolean }>;
  list(session: string, at: number): Promise<Receipt[]>;
  get(session: string, at: number, id: string): Promise<Receipt | null>;
  remove(session: string, at: number): Promise<void>;
  workspace(session: string, at: number): Promise<Workspace>;
  resetWorkspace(
    session: string,
    at: number,
    requestGeneration: number,
  ): Promise<{ result: "seeded" | "stale" } & Workspace>;
  close(): Promise<void>;
}
export class Problem extends Error {
  readonly status: number;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
  }
}
export const TTL = 60 * 60 * 1000;
export const MAX_RECORDS = 50;
