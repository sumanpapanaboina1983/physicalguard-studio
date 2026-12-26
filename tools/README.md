# Local commands

Run from the repository root. Source is inspectable in this directory.

| Command | Behavior |
|---|---|
| `npm run dev` | Build Studio and serve the integrated local API on port 4173 |
| `npm run feature -- PG-20` | Print the path, focused prompt, tasks and acceptance table. No files are modified |
| `npm run test:plan` | Show all feature IDs, dependencies and driver presence |
| `npm run cases -- PG-20` | Read fixtures, compare answer copies and display expected values |
| `npm run schemas` | Check serializer shape examples and adapters for invalid input |
| `npm run test:feature -- RT-02` | Execute just one feature projection |
| `npm run test:probes` | Run all present decision drivers |
| `npm run test:known` | Run regression checks on the new Studio |
| `npm run test:e2e` | Run browser tests after Playwright installation |
| `npm run test:visual` | Run visual layout and image capture subset |
| `npm run compliance` | Local pre-entry evidence check. Add `-- --receipt` after actual entry |
| `npm run studio:compare` | Report all differences from bundled UI |
| `node tools/ui-diff.mjs /path/to/new-export` | Compare a later Studio export without applying it |

Read [the conformance protocol](../specifications/acceptance/v2-conformance.md) before interpreting the results.
