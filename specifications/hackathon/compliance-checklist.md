# Compliance tracker

| ID | Condition | Current status |
|---|---|---|
| HC01 | Confirm registration, 18+, profile, residence, employer and family exclusions, team size, one entry and IP rights privately | Pending |
| HC02 | Install AWS Agent Toolkit and Amplify skill and preserve sanitized proof | Pending |
| HC03 | Use the skill on a meaningful change and link the revision and outcome | Pending |
| HC04 | Confirm actual Amplify front end deployment and applicable free-tier conditions | Pending |
| HC05 | Verify live public reachability for both AI scoring and human users through judging | Pending |
| HC06 | Public GitHub repository, actual source, README, approved OSI license and notices | Pending |
| HC07 | Public video under 180 seconds, verbal disclosure, description prefix, rights and playback verified | Pending |
| HC08 | Publish 500+ words on AWS Builder Center with required build, learning, costs, category and three links | Pending |
| HC09 | Select one matching category tag on the project | Pending |
| HC10 | Check originality, prior publication, third-party permissions and team declarations | Pending |
| HC11 | Recheck every form field and link, submit only with owner authority and retain private confirmation | Pending |

Update register.json with sanitized evidence references. Never store personal eligibility documents in this repository.

## Offline preflight
`npm run compliance` checks unique HC01–HC11 records, the evidence fields of HC01–HC10 and distinct installation and use references. It exits nonzero while incomplete. Mark status verified only after actual review. Use UTC timestamps such as 2026-12-25T12:00:00Z. Use different anchors if a single recording shows both installation and usage. The table above records the initial snapshot. Keep register.json current.

Before entry, separately review the form and all human conditions including the chosen category, rights and eligibility. HC11 must exist but its confirmation stays pending until the owner submits. After receipt run `npm run compliance -- --receipt`. This checks fields only. It cannot confirm links, date authenticity, proof content, AWS qualification or successful entry.
