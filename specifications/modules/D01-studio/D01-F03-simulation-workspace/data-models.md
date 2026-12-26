# D01-F03 · data and ownership

**Write boundary** — Keep camera and active renderer local to the viewport. Read poses only from the trace adapter. Neither renderer advances authoritative time.

**Invariant** — A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

| Direction | Typed attributes |
| --- | --- |
| Internal input | runId (string), seq (number), pose (Pose), cargo (ReadonlyArray<string>), mode (string) |
| Successful result | scene (Scene) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D01-F03/`. Private raw evidence stays outside any public build. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
