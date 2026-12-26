# PG-13.2 · error and recovery

**Proposed diagnostic** — `FUTURE_EVENT`

Observed progression — cutoff frozen → events selected → narrative checked.

## Failure to reproduce first

No telemetry cannot become proof of safe recovery. Later events stay hidden during replay. 

Generate a late-cursor summary then seek backwards to just before the request. Ensure neither the rendered text nor the next model request contains future acknowledgment. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Filter context by workspace and time before inference, validate references and output shape after inference, and keep provider keys off the client.

## Recovery sequence

1. Identify which part of the operation completed. Key summaries by episode, cutoff, permission scope and model version. Redact identities from any retained snippets. Never mutate incident status.
2. Discard the contaminated response, expire the cache entry and regenerate from the authorized prefix only.
3. Retry from a verified context. Earlier answer cannot mention confirmed acknowledgment. Later answer cites its exact frame and still distinguishes observed recovery.
4. Compare answer timeline with the incident record at two cutoffs. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
