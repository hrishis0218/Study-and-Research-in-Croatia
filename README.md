# Study & Research in Croatia

A guide for international PhD candidates, postdocs, students and visiting researchers coming to Croatia.

It should answer one question: *if I receive an offer in Croatia tomorrow, can I find everything I need to do before arriving, after arriving, during my contract and when it ends?*

> **Status: draft.** The first version of the website is built, but no person has reviewed it yet. It is not legal, tax or immigration advice. Check with the responsible authority before acting on it.

## What is here

| Path | Contents |
|---|---|
| [`src/pages/`](src/pages/) | The website's pages |
| [`src/data/route.ts`](src/data/route.ts) | The steps shown on the route page |
| [`research/relocation-dossier.md`](research/relocation-dossier.md) | Findings so far on residence, health insurance, OIB and tax |
| [`research/source-register.md`](research/source-register.md) | Each rule with its source, date and confidence |
| [`research/verification-log.md`](research/verification-log.md) | Conflicts and open questions |
| [`src/data/institutions.json`](src/data/institutions.json) | Universities and public research institutes |
| [`docs/editorial-policy.md`](docs/editorial-policy.md) | Source and publication rules |
| [`docs/site-architecture.md`](docs/site-architecture.md) | Planned site and data structure |
| [`docs/content-backlog.md`](docs/content-backlog.md) | What comes next |

## Running it

Requires Node.js 22.12 or later.

```sh
npm install
npm run dev      # preview while editing
npm run build    # check the data, then build into dist/
node scripts/check-data.mjs --write   # after editing the source register
```

## Publishing

The site goes live only after GitHub Pages is turned on: **Settings, Pages, Source: GitHub Actions**. Every push to `main` then publishes it.

Pages show a draft notice and ask search engines not to index them while `DRAFT` is `true` in `src/site.ts`.

## Contributing

Corrections are welcome through GitHub Issues. Please include a link to an official source and the date you checked it. Do not post personal documents, permit numbers or other private details.
