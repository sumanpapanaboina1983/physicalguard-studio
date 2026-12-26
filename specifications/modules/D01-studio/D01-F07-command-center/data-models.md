# D01-F07 · data and ownership

**Write boundary** — Cache summaries by workspace, filter and as-of revision. Invalidate on reset, review, incident transitions and new assessments.

**Invariant** — A view may request a change only through a domain action. It cannot certify results, advance physics during redraw or drop workspace boundaries.

| Direction | Typed attributes |
| --- | --- |
| Internal input | scope (string), asOf (string), filter (string) |
| Successful result | machines (number), held (number), alerts (ReadonlyArray<Reason>) |

For scoped products, resolve identity, revision, generation and correlation ID before this operation. Timestamps use UTC. Distances are metres, heading radians and simulation time integer milliseconds. Preserve meaningful array order and reject duplicate logical IDs. See [domain contracts](../../../domain-contracts.md).

Keep diagnostic evidence separate from product state. This feature’s proposed evidence destination is `evidence/feature-verification/<revision>/D01-F07/`. Private raw evidence stays outside any public build. Treat URLs and display values as untrusted. Insert text through escaped helpers and authorize each deep link independently.
