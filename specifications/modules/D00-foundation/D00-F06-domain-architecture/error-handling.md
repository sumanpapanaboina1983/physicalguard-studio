# D00-F06 · error and recovery

**Proposed diagnostic** — `PORT_VIOLATION`

Observed progression — parse → normalize → evaluate → explain.

## Failure to reproduce first

Importing DOM, cloud SDK or model packages into the core fails the boundary test. 

Change the process timezone, wall clock and property order. Compare normalized verdicts and run a dependency scan that fails on a browser import. Preserve evidence of the state before the attempt and after the failure. Use [the matrix](acceptance-criteria.md) for exact outcomes. Deployment credentials stay outside the source tree. Review output paths and redact terminal transcripts before sharing.

## Recovery sequence

1. Identify which part of the operation completed. Store example bytes and schema version in packages/contracts. Canonicalize object keys, preserve sequence order and never infer trust from a hash.
2. Remove browser or AWS imports from the core and move them to the calling adapter. Recheck the same normalized fixture in both runtimes.
3. Retry from a verified context. Both return hold with the same missing-site reason and no side effects. Pass a valid site and compare the matched rule IDs too.
4. Replay a saved fixture from a clean process without network. Record any difference and leave the related criterion open.

Keep an invalid input, an unavailable dependency, a valid negative verdict and an unknown outcome distinct. Do not retry irreversible work on an ambiguous acknowledgment. Never substitute a prerecorded success.
