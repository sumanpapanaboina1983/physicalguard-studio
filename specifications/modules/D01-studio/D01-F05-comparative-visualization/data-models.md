# D01-F05 · data and ownership

**Write boundary** — Keep pair IDs and alignment anchors as view state. Preserve both source traces and display offsets independently of stored event time.

**Invariant** — A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

| Direction | Typed attributes |
| --- | --- |
| Internal input | leftRun (string), rightRun (string), anchor (string), clock (number) |
| Successful result | leftSeq (number), rightSeq (number), differences (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D01-F05/`. Private raw evidence stays outside any public build. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
