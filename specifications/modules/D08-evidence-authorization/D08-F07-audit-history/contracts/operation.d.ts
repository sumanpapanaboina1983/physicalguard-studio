// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  transaction: string
  actor: string
  subject: string
  kind: string
  reason: string
  correlationId: string
}>
export type Result = Readonly<{
  sequence: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
