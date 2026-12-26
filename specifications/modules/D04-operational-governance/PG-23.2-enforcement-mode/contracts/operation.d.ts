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
export type Snapshot = Readonly<{
  id: string
  digest: string
  machineId: string
  configRef: string
  layoutRef: string
  scope: string
  policyRef: string
}>
export type Input = Readonly<{
  snapshot: Snapshot
  proposalId: string
  controls: ReadonlyArray<string>
}>
export type Result = Readonly<{
  dispatchReceipt: Receipt
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
