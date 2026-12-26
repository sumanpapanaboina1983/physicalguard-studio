// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  id: string
}>
export type Result = Readonly<{
  reviewedScope: string
  issuedAt: string
  evidenceRefs: ReadonlyArray<string>
  restrictions: ReadonlyArray<string>
  simulationOnly: boolean
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
