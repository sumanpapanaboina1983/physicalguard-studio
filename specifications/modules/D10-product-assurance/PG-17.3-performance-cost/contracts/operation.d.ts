// Internal operation after identity resolution. Keep probe inputs separate.
export type Cost = Readonly<{
  currency: string
  amountDecimal: string
  measured: boolean
}>
export type Input = Readonly<{
  build: string
  device: string
  workload: string
  period: string
}>
export type Result = Readonly<{
  latencyMs: ReadonlyArray<number>
  bytes: number
  cost: Cost
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
