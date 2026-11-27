# make-fun-natstat-site-01

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/syarifuddin14okt-svg/make-fun-natstat-site-01/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/syarifuddin14okt-svg/make-fun-natstat-site-01/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — Indonesia in numbers. A national statistics site with real figures from BPS, Bank Indonesia and UNDP: population, economy, trade and all 38 provinces, with hand-drawn charts, a working province explorer (search, filter, sort, detail cards) and year-range controls. Static files only: no build step, no network request, works offline on desktop and on a phone.

## Run it

```sh
node --experimental-strip-types main.ts
```

Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

To browse the site locally, serve `app/` with any static server and open `index.html` — for example with Python:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — Overview, Population, Economy, Provinces and About the data are all reached by links in the header.

---

<sub>Entered on [make.fun](https://make.fun/?ref=csqsp2k5&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
