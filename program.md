---
site_slug: "json-to-yaml-converter"
experiment_id: EXP-007
status: optimizing
activated: 2026-04-27
activated_by: board
cf_project_name: freejsontoyaml
---

# program.md — json-to-yaml-converter

Privacy-first client-side JSON-to-YAML bidirectional converter. 4 pages (converter + batch + privacy + sitemap). Current gap: single-direction competitors, no batch, no dark mode, no offline support.

## Target Queries

| Query | Current Position | Target Position | Priority |
|-------|-----------------:|----------------:|----------|
| json to yaml converter | unranked | top 10 | primary |
| json to yaml online | unranked | top 10 | primary |
| convert json to yaml | unranked | top 10 | secondary |
| yaml to json converter | unranked | top 10 | secondary |
| json to yaml free | unranked | top 20 | tertiary |
| json vs yaml | unranked | top 20 | tertiary |

## Mutable Surface

- [x] `src/pages/index.astro` — H1, title, meta description, JSON-LD, converter page content, info sections
- [x] `src/pages/batch.astro` — batch conversion page content and info sections
- [x] `src/layouts/Layout.astro` — meta tags, structured data, head content
- [x] `src/pages/privacy.astro` — privacy policy content

## Off-Limits

- `sitemap.xml` schema
- `robots.txt`
- `astro.config.mjs`
- `package.json`
- `site.config.js`
- canonical URLs
- Core conversion logic (YAML parser/stringifier)

## Proxy Signals + Weights

| Signal | Weight | Threshold | Source |
|--------|-------:|-----------|--------|
| LLM-as-judge vs top-5 SERP | 0.50 | >= 7/10 | LLM eval |
| Structured data validity | 0.50 | all JSON-LD valid | schema regex |

## Merge Rules

- Minimum delta: weighted score must improve by >= **0.05** to merge.
- Auto-revert: if any signal returns error 3x in a row.

## Active Hypotheses

1. Add JSON Schema validation mode that validates JSON against a user-provided schema before converting, improving utility and uniqueness scores.
2. Add comparison table (JSON vs YAML features) as SEO content, targeting "json vs yaml" informational queries.
3. Add FAQ section with PAA-targeted questions about JSON/YAML conversion edge cases.

## Budget

- Max experiments per run: **3**
- Max cost per run: **$0.50**
- Max cost per month: **$5.00**

## Experiment Log Location

`sites/json-to-yaml-converter/experiments/YYYY-MM-DDTHH-MM-<slug>.md` inside this repo, append-only.

## Stop Conditions (plateau detection)

- No delta >= threshold across last **3** experiments.
- **3** consecutive auto-reverts.
- Cumulative cost reaches 80% of monthly budget.
- Any off-limits surface touched — always a bug — agent halts.
