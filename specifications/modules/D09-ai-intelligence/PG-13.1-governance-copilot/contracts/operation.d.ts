// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  question: string
  scope: string
  recordRefs: ReadonlyArray<string>
}>
export type Result = Readonly<{
  answer: string
  citations: ReadonlyArray<string>
  unknowns: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
