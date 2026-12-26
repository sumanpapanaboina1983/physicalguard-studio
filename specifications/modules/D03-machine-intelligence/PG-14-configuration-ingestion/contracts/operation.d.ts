// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  source: string
  eventId: string
  before: string
  after: string
}>
export type Result = Readonly<{
  impactRef: string
  candidateId: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
