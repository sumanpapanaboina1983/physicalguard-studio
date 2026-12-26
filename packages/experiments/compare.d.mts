export type CaseOutcome = "pass" | "fail";
export type CompareGate = "eligible" | "held";
export type CompareReport = {
  complete: boolean;
  snapshot: string;
  gate: CompareGate;
  results: Record<string, CaseOutcome>;
};
export type CompareResult = {
  ok: boolean;
  issues: string[];
  full?: number;
  selected?: number;
  missed?: string[];
  missedFailures?: string[];
  different?: string[];
  reduction: number | null;
};
export function compare(input: {
  full: CompareReport;
  targeted: CompareReport;
  affected: string[];
  catalog: string[];
}): CompareResult;
