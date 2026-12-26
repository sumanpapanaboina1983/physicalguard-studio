// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  impactId: string
  eligibleActions: ReadonlyArray<string>
  policyRef: string
}>
export type Result = Readonly<{
  draft: string
  tests: ReadonlyArray<string>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
