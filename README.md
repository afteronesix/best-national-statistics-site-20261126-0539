# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/afteronesix/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/afteronesix/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An independent national statistics site for Indonesia — built for the
[make.fun bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

283.5 million people, 38 provinces, 17,508 islands: every headline figure with
its source and year. Population pyramid, GDP and sector charts, a searchable
and sortable table of all 38 provinces with a working CSV download, a
two-province comparison tool, and a sources-and-method page that names where
every number came from.

## The site

- **Overview** — six headline indicators (population, GDP, GDP per capita, HDI,
  poverty, unemployment) with 2015–2024 GDP and population charts, the largest
  provinces, and the key facts for 2024.
- **Population** — a 2024 population pyramid by five-year age group, age
  structure, and what the shape means for the demographic dividend.
- **Economy** — GDP in dollars or growth rate (switchable), GDP by sector as a
  donut, and ten-year series for inflation, poverty and unemployment.
- **Regions** — all 38 provinces: search, filter by island, sort by population,
  name or HDI, compare any two provinces, download the table as CSV.
- **Sources & method** — every figure's publication, plus the method notes
  (which unemployment measure, why provincial figures don't sum exactly).

## Figures

Headline figures are real and sourced: World Bank World Development Indicators
2024 (population 283.5m, GDP $1.396tn, GDP per capita $4,925) and Statistics
Indonesia (BPS) 2024 releases (real GDP growth 5.03%, poverty 8.57% in
September 2024, open unemployment 4.91% in August 2024, HDI 75.02).
Provincial populations are BPS mid-2024 projections. Nothing is estimated,
modelled, or copied from another statistics site, and the site is not
affiliated with BPS or the World Bank.

## Run it

Static files only — no build step, no network requests, no tracking.

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Open `app/index.html` in a desktop browser or on a phone. `main.ts` (Node 22)
copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/` — the site: `index.html`, `style.css`, `data.js` (all figures),
  `charts.js` (hand-rolled SVG charts), `views.js` (the five pages),
  `main.js` (hash router)
- `screenshots/` — four real renders: overview, population, economy, regions on a phone
- `vendor/makefun-frontend.ts` — the kit's vendored library, unchanged
- `main.ts` — the entry program; `serve.ts` — a tiny dev server
