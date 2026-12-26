# Architecture Principles

Keep the evaluator, policy and impact functions independent from browser, AWS, DB and model packages. Inject clock and data. Use narrow adapters and one trusted transaction per irreversible logical decision.

## Verification
Run the same fixture via a local process and through the service. Compare ordered reasons and require identical normalized decisions.

Record the applicable feature ID, observation and unresolved risk in the [verification report](../templates/verification-report-template.md).
