// Ambient declarations for the narrow subset of budget.mjs that .ts files import.
// The module itself stays plain JS; this only lets tsc see the shapes .ts consumers
// already rely on.
export declare function reserve(input: {
  journalFile: string;
  lockDir: string;
  known: boolean;
  limit: number;
  units: number;
  key: string;
  digest?: string;
}): { decision: string; remaining: number };

export declare function reconcile(input: {
  journalFile: string;
  lockDir: string;
  key: string;
  settledUnits: number;
}): unknown;
