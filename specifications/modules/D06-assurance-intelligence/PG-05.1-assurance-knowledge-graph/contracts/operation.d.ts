// Internal operation after identity resolution. Keep probe inputs separate.
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
export type Input = Readonly<{
  version: string
  nodes: ReadonlyArray<string>
  typedEdges: ReadonlyArray<Edge>
  scope: string
}>
export type Result = Readonly<{
  index: ReadonlyArray<Edge>
  revision: number
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
