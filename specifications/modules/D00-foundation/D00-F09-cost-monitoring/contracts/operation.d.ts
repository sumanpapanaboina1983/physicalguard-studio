// Internal operation after identity resolution. Keep probe inputs separate.

export type Input = Readonly<{
  service: string
  plan: string
  limit: number
  consumed: number
  period: string
  units: number
  requestId: string
}>
export type Result = Readonly<{
  action: string
  remaining: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
