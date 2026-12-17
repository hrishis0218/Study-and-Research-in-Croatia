# Study & Research in Croatia

A planned guide for international PhD candidates, postdocs, students and visiting researchers coming to Croatia.

It should answer one question: *if I receive an offer in Croatia tomorrow, can I find everything I need to do before arriving, after arriving, during my contract and when it ends?*

> **Status: research phase.** There is no website yet. The notes here are incomplete, have not been reviewed by a person, and are not legal, tax or immigration advice. Check with the responsible authority before acting on them.

## What is here

| Path | Contents |
|---|---|
| [`research/relocation-dossier.md`](research/relocation-dossier.md) | Findings so far on residence, health insurance, OIB and tax |
| [`research/source-register.md`](research/source-register.md) | Each rule with its source, date and confidence |
| [`research/verification-log.md`](research/verification-log.md) | Conflicts and open questions |
| [`src/data/institutions.json`](src/data/institutions.json) | Universities and public research institutes |
| [`docs/editorial-policy.md`](docs/editorial-policy.md) | Source and publication rules |
| [`docs/site-architecture.md`](docs/site-architecture.md) | Planned site and data structure |
| [`docs/content-backlog.md`](docs/content-backlog.md) | What comes next |

## Checking the data

Requires Node.js 18 or later. There is nothing to install.

```sh
node scripts/check-data.mjs          # validate
node scripts/check-data.mjs --write  # validate and regenerate the Markdown register
```

## Contributing

Corrections are welcome through GitHub Issues. Please include a link to an official source and the date you checked it. Do not post personal documents, permit numbers or other private details.
