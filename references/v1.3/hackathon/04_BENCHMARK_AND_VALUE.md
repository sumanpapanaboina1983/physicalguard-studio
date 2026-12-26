# Commercial value and benchmark protocol

Hypothesis: targeted, assumption-aware revalidation reduces redundant effort without missing affected scenarios. Target buyers: warehouse automation teams and robotics integrators; initial user: quality/safety engineer. Adoption and willingness to pay are unvalidated; conduct discovery interviews and record findings without claiming customer traction.

Freeze fixture version, baseline/candidate/remediated snapshots, policies, graph, seed, scenario set, evaluator version and environment. Run exhaustive regression as reference and targeted selection against identical inputs. Include unrelated change, new composite capability, assumption break, policy change, expired evidence, unknown dependency and stale review. Unknown dependency must fail closed or require full validation. Independent evaluator must not reuse controller success as policy compliance.

Report full count F, selected count S, missed affected scenarios M (target zero on fixture suite), agreement in eligibility, wall time (repeat and report median/range), retained applicable evidence and actual AWS usage/cost over a dated interval. Reduction = (F-S)/F when F>0. Compare results to independent full run; if M>0, mark failed and fix or fall back. Publish raw traces, commands, fixture hash and commit; distinguish simulated outcomes from physical safety. Do not extrapolate fixture savings to customer ROI without assumptions.

| Metric | Result |
|---|---|
| Full/targeted executions | Not measured |
| Missed affected scenarios | Not measured |
| Eligibility agreement | Not measured |
| Median runtime | Not measured |
| Actual AWS cost and period | Not measured |

Cost report: service, free-tier quota/eligibility, measured consumption, actual bill, projected load assumptions, alerts and workload caps. No claim of zero cost until verified.
