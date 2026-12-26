// Internal operation after identity resolution. Keep probe inputs separate.
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
export type Input = Readonly<{
  snapshotId: string
  nodeId: string
  direction: string
  filter: string
}>
export type Result = Readonly<{
  nodes: ReadonlyArray<string>
  edges: ReadonlyArray<Edge>
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
