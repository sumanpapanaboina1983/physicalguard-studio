# VisualSuite · responsibilities

| Responsibility | Owner and decision |
|---|---|
| Entry and validation | Fix viewport, clock, seed, renderer, device scale and fonts. Capture the eight shipped states and the blocked, stopped, expired and benchmark mismatch states. |
| Core behavior | Use keyboard navigation and role queries to test focus order, cancellation, contrast, text alternatives and reduced motion. Inspect bounding rectangles for overlap or clipping. |
| Result and integration | Compare pixels only against a reviewed baseline for the same platform. Independent reviewer resolves intentional changes. Missing screenshots or manual sign-off leave the overall gate open. |
| Persistence or local state | Keep baseline IDs, candidate capture, diff and accessibility observations by browser and viewport. The matrix projects functional visual checks only. |

Use these boundaries within `tests/visual and tests/accessibility`. They need separate tests but do not require separate services. Shared typed contracts belong in `packages/contracts` when adopted. Treat the [feature contract](interface-contracts.md) as the starting proposal.

**Inputs from** [D01-F08](../../../modules/D01-studio/D01-F08-guided-demo/README.md), [D01-F07](../../../modules/D01-studio/D01-F07-command-center/README.md). With unavailable inputs, run isolated contract tests and keep integration pending.

**Downstream checks** — [PG-18.1](../../../modules/D10-product-assurance/PG-18.1-deployment-verification/README.md). Exercise one consumer using the actual return value, or a documented recording while the consumer is unavailable.

## State progression

**state captured → diff reviewed → accessibility checked**

On `VISUAL_REGRESSION` stop at the last reliable state. Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review. Do not infer a later transition from a button click.

## Security and lifecycle

Separate protected receipts from public deliverables. Use synthetic guest data for tests and redact identifiers from all review material. A guessed value, test fixture or empty job cannot be evidence of a successful release.

Keep the approved baseline, fix the obstruction and recapture the same cursor and viewport for independent review.
