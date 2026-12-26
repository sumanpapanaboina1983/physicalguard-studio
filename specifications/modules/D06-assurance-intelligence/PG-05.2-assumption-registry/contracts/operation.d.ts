// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  id: string
  version: string
  kind: string
  owner: string
  scope: string
  predicate: string
  refs: ReadonlyArray<string>
}>
export type Result = Readonly<{
  record: string
  revision: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
