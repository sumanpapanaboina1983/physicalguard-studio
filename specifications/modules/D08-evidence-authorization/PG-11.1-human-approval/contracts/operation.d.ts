// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  assessmentId: string
  fingerprint: string
  decision: string
  reason: string
  acknowledged: boolean
}>
export type Result = Readonly<{
  decisionId: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
