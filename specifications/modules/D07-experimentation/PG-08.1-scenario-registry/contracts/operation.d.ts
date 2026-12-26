// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  id: string
  version: string
  cohort: string
  claims: ReadonlyArray<string>
  expectedPredicates: ReadonlyArray<string>
}>
export type Result = Readonly<{
  catalogVersion: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
