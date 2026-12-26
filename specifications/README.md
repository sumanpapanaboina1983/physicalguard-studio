# PhysicalGuard v3.0

[Start here](../README.md) · [Final stack](tech-stack.md) · [All 83 source mappings](source-map.md) · [Local API](local-api.md) · [Verification scope](../VERIFICATION.md)

## Guide library

[Open the implementation guides](implementation-index.md) · [Test coverage](acceptance/v2-matrix.md) · [Test runner](acceptance/v2-conformance.md)

Read product-vision, product-scope, architecture and domain-contracts first. Find the selected ID in feature-index.md or run the feature command from the project root. dependency-matrix.md is an acyclic dependency graph. The order is a possible implementation path. Work in small slices and collect independent evidence. Every product status starts pending.

Use modules/ for executable work descriptions, experience-design/ for integration, engineering-standards/ for constraints, acceptance/ for independent verification, hackathon/ for public requirements and templates/ for records. features.json indexes the frozen kit. Update its fields, the selected plan and trace together on material change. manifest.json provides PF/1.0 references through trace/ with F-number aliases. Keep original IDs stable. The shipped original files under ../references remain useful for detailed definitions. Current user decisions and official contest rules take priority over prior proposals.

## Crosswalk
PG-01 maps to D00 and D01 shell. PG-25 maps to D00-F07 and D01-F02. PG-12 maps to D01-F07 and D08-F07. PG-30 maps to D01-F08. PG-17/18 split across D10. Other original PG numbers remain explicit or decimal children. The runtime additions do not replace original P0. The v3 brief describes 12 UI additions and 44 planned review checks. Score engineering and visual acceptance separately.

Start with [delivery phases](delivery-phases.md), [parent coverage](parent-feature-map.md) and the [feature index](feature-index.md). The concrete setup and independent checks are mirrored in tests/feature-vectors.json at the repository root. infrastructure/register.mjs is a preflight helper only. The register, skill evidence and public access remain to be verified.
