// Internal operation after identity resolution. Keep probe inputs separate.
export type Reason = Readonly<{
  code: string
  subject: string
  message: string
}>
export type Receipt = Readonly<{
  id: string
  state: string
  revision: string
  reasons: ReadonlyArray<Reason>
}>
export type Input = Readonly<{
  url: string
  buildId: string
  route: string
  region: string
  time: string
}>
export type Result = Readonly<{
  receipt: Receipt
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
