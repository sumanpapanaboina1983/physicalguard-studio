// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Input = Readonly<{
  policyId: string
  actor: string
  action: string
  asset: string
  site: string
  requirements: ReadonlyArray<string>
}>
export type Result = Readonly<{
  draftId: string
  diagnostics: ReadonlyArray<Reason>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
