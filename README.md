[![competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xingxing717/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xingxing717/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Japan in Numbers — National Statistics Atlas

An independent, unofficial atlas of Japan's national statistics, built as a
static website that runs entirely offline from its own files.

## What it is

One country, nine sections, every figure with its publisher and reference
year:

- **Overview** — six headline indicators (population, GDP, GDP per person,
  unemployment, inflation, life expectancy) plus a switchable ten-year chart
  and the latest statistical releases.
- **Population & demographics** — population 2015–2024, age structure
  (11.4% under 15, 58.8% working age, 29.8% aged 65+), fertility 1.20,
  life expectancy 84.0 years.
- **Economy & GDP** — nominal GDP and real growth 2015–2024, GDP by sector,
  government debt at 251% of GDP.
- **Labour market** — unemployment 2015–2024, labour force 69.6m,
  job-openings ratio 1.25.
- **Prices & inflation** — CPI inflation 2015–2024, from near zero to 2.7%.
- **Trade** — record ¥107.9tn of exports in 2024, top partners and products,
  and the record ¥29.3tn current-account surplus.
- **Regions** — the ten largest prefectures (sortable, filterable by region)
  and the eight regions.
- **Data tables** — every annual series in one searchable, sortable table,
  with a CSV download generated in the browser.
- **Methodology & sources** — the full source list and the rules the atlas
  follows (single data vintage, no blending, calculated figures labelled).

## How it works

- `app/index.html` is the shell; `app/app.js` renders the nine hash-routed
  sections; `app/data.js` holds every figure with its source;
  `app/charts.js` draws hand-written SVG line, bar and donut charts.
- No build step, no framework, no network request: every file the site
  loads is under `app/`, and it uses system fonts only.
- Every control works: navigation links, series tabs, sortable column
  headings, region filter chips, table search, CSV download.

## Figures

All figures are published statistics, reference year 2024 unless stated:
World Bank World Development Indicators (2026 vintage), Statistics Bureau
of Japan, Ministry of Finance (trade statistics and balance of payments),
Cabinet Office, IMF World Economic Outlook, Ministry of Health, Labour and
Welfare, United Nations World Population Prospects 2024, Japan National
Tourism Organization. See Methodology in the site for the full list.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged).

## License

MIT — see `LICENSE`.
