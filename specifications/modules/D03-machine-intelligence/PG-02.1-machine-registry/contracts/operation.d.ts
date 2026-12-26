// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  externalId: string
  type: string
  siteId: string
  name: string
}>
export type Result = Readonly<{
  machineId: string
  revision: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
