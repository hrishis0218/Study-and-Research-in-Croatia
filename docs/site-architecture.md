# Site architecture

Target structure. The site itself has not been built yet.

## Sections

| # | Section | Path |
|---|---|---|
| 1 | Find an Opportunity | `/opportunities/` |
| 2 | Apply & Get Hired | `/apply/` |
| 3 | Immigration & Visas | `/immigration/` |
| 4 | Moving to Croatia | `/relocation/` |
| 5 | Living in Croatia | `/living/` |
| 6 | PhD in Croatia | `/phd/` |
| 7 | Postdoctoral Research | `/postdoc/` |
| 8 | Family & Travel | `/family/` |
| 9 | After Your Contract | `/after-contract/` |

The homepage starts from the reader's situation: pursuing a PhD, looking for a postdoc, moving to Croatia, or already living there.

## Technology

Astro, Markdown content and JSON data, hosted on GitHub Pages. English first, light mode by default, mobile first.

On GitHub Pages a project site is served from a subpath, so Astro's `base` must be set to `/Study-and-Research-in-Croatia` unless a custom domain is used.

## Data

| File | Holds |
|---|---|
| `src/data/source-register.json` | Every sourced rule, with confidence and date |
| `src/data/institutions.json` | Universities and research institutes |

Pages should refer to a source by its `id`, so that a corrected fee or date changes in one place.

### Institution roles

`degree-awarding`, `doctoral-enrolling`, `research-employer`, `project-partner`, `clinical-or-specialist-centre`. An institution can have several. A doctoral candidate can be employed by an institute while enrolled at a university; `doctoral_route` will explain that link.

### Institution status

- `lead`: suggested, not checked
- `listed`: its existence is supported by a source, but details are missing
- `verified`: official website, roles and contacts confirmed
