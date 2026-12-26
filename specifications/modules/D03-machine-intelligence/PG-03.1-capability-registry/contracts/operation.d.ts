// Internal operation after identity resolution. Keep probe inputs separate.
export type Capability = Readonly<{
  id: string
  origin: string
  permission: string
  observationRefs: ReadonlyArray<string>
}>
export type Input = Readonly<{
  config: string
  scope: string
  origin: string
}>
export type Result = Readonly<{
  records: ReadonlyArray<Capability>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
