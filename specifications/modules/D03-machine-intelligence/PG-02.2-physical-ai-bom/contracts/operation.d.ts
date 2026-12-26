// Internal operation after identity resolution. Keep probe inputs separate.
export type Component = Readonly<{
  id: string
  kind: string
  version: string
  supplier: string
}>
export type Edge = Readonly<{
  from: string
  to: string
  kind: string
}>
export type Input = Readonly<{
  schemaVersion: string
  components: ReadonlyArray<Component>
  dependencies: ReadonlyArray<Edge>
  source: string
}>
export type Result = Readonly<{
  manifestRef: string
  digest: string
}>
export type Failure = Readonly<{ code: string, retryable: boolean, field?: string }>
export type Outcome = { ok: true, value: Result } | { ok: false, error: Failure }
export type Operation = (input: Input) => Promise<Outcome>
