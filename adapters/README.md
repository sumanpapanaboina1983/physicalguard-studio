# Adapters

- persistence owns PGlite and pg, session locks, receipt storage and ordered SQL upgrades. The first migration creates sessions and receipts. Add the next version to the migration runner without editing applied history.
- simulation owns MuJoCo, geometry, contact sampling and disposal. One sphere moves along x with zero gravity and ten 2 ms substeps per output. The probe accepts 0–500 ticks. Every worker invocation has a 30 second termination budget.
- telemetry logs method, response status and elapsed time without tokens, request bodies or connection strings.
- ai is an offline deterministic explanation template. Nothing calls a remote model or executes model-generated instructions.

Adapters implement domain interfaces. Browser code may call the worker. SQL and infrastructure credentials stay on the server.
