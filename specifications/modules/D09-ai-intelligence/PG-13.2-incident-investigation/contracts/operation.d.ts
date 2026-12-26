// Internal operation after identity resolution. Keep probe inputs separate.
export type Finding = Readonly<{
  id: string
  outcome: string
  sourceRefs: ReadonlyArray<string>
}>
export type Input = Readonly<{
  incidentId: string
  cursor: number
  observationRefs: ReadonlyArray<string>
}>
export type Result = Readonly<{
  facts: ReadonlyArray<Finding>
  hypotheses: ReadonlyArray<string>
  gaps: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
