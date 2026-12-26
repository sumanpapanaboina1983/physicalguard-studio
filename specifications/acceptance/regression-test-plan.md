# Regression Test Plan

Tier 1 runs offline checks on every change. Tier 2 runs negative cases and scoped persistence tests per affected feature. Tier 3 exercises all J01–J12 flows, browser matrix and an independent full reference suite on release candidates. Run four current export regressions and retain the archived failing legacy suite for comparison. Retain negative assertions through migrations. Document changed visual intent and review new references by hand.
