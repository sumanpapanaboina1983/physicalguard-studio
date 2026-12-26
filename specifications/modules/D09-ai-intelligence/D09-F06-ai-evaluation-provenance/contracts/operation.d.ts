// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  source: string
  version: string
  templateRef: string
  inputRefs: ReadonlyArray<string>
  usage: number
  outcome: string
}>
export type Result = Readonly<{
  provenanceId: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
