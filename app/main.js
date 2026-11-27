// NusaStat — hash-routed single-page site. All data is local (data.js);
// no network request is ever made. Charts are hand-drawn SVG.
import {
  COUNTRY, HEADLINE, GDP_GROWTH, GDP_LEVEL, INFLATION, UNEMPLOYMENT,
  POVERTY, POPULATION, AGE, SECTORS, TRADE, PROVINCES, FACTS,
} from "./data.js";

const app = document.getElementById("app");
const fmt = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------- SVG charts ---------- */

function lineChart(series, { w = 680, h = 260, ymin = null, ymax = null, unit = "", zeroLine = true } = {}) {
  const padL = 64, padR = 14, padT = 18, padB = 28;
  const vals = series.map((p) => p.v);
  let lo = ymin ?? Math.min(...vals), hi = ymax ?? Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo, pad = span * 0.12;
  lo -= pad; hi += pad;
  const X = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const Y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const gridVals = [0, 1, 2, 3].map((k) => lo + ((hi - lo) * k) / 3);
  let s = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart">`;
  for (const g of gridVals) {
    s += `<line class="grid" x1="${padL}" y1="${Y(g)}" x2="${w - padR}" y2="${Y(g)}"/>`;
    s += `<text class="tick" x="${padL - 6}" y="${Y(g) + 4}" text-anchor="end">${fmt(g, g % 1 ? 1 : 0)}${unit}</text>`;
  }
  if (zeroLine && lo < 0 && hi > 0) s += `<line class="axis" x1="${padL}" y1="${Y(0)}" x2="${w - padR}" y2="${Y(0)}"/>`;
  s += `<polyline class="line" points="${series.map((p, i) => `${X(i).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ")}"/>`;
  series.forEach((p, i) => {
    s += `<circle class="dot" cx="${X(i)}" cy="${Y(p.v)}" r="4.5"/>`;
    const anchor = i === 0 ? "start" : i === series.length - 1 ? "end" : "middle";
    s += `<text class="vlabel" x="${X(i)}" y="${Y(p.v) - 10}" text-anchor="${anchor}">${fmt(p.v, p.v % 1 ? 2 : 0)}${unit}</text>`;
    s += `<text class="tick" x="${X(i)}" y="${h - 8}" text-anchor="middle">${p.year}</text>`;
  });
  return s + "</svg>";
}

function barChart(rows, { w = 680, h = 300, unit = "", highlight = -1 } = {}) {
  const padL = 150, padR = 46, padT = 8, rowH = (h - padT - 14) / rows.length;
  const max = Math.max(...rows.map((r) => r.v));
  let s = `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart">`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH + 4, bw = ((w - padL - padR) * r.v) / max;
    s += `<text class="tick" x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end">${esc(r.label)}</text>`;
    s += `<rect class="bar${i === highlight ? " hl" : ""}" x="${padL}" y="${y}" width="${Math.max(bw, 2).toFixed(1)}" height="${Math.max(rowH - 9, 6)}" rx="3"/>`;
    s += `<text class="vlabel" x="${padL + bw + 7}" y="${y + rowH / 2 + 4}">${fmt(r.v)}${unit}</text>`;
  });
  return s + "</svg>";
}

function donut(rows, { size = 240 } = {}) {
  const total = rows.reduce((a, r) => a + r.v, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
  const colors = ["#0e5f56", "#d98a1f", "#3a7d8c", "#7a9a5b", "#8a5f9e", "#b5542d", "#4a6fa5", "#9c8a4a", "#5b7a6b", "#a03a5b", "#6b8e23", "#2f6f6a", "#c07a3a", "#7d7d7d"];
  let a0 = -Math.PI / 2, paths = "";
  rows.forEach((row, i) => {
    const a1 = a0 + (row.v / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(row.name)}: ${fmt(row.v)}%</title></path>`;
    a0 = a1;
  });
  const legend = rows.map((row, i) =>
    `<span class="legend"><i style="background:${colors[i % colors.length]}"></i>${esc(row.name)} · ${fmt(row.v)}%</span>`).join("");
  return `<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center">
    <svg class="chart" style="max-width:${size}px" viewBox="0 0 ${size} ${size}" role="img" aria-label="Share of GDP by sector">${paths}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" style="font:700 22px Georgia,serif;fill:#0a423c">100%</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" style="font-size:11px;fill:#6b7a77">of GDP, 2024</text></svg>
    <div style="flex:1;min-width:220px">${legend}</div></div>`;
}

/* ---------- Shared bits ---------- */

function kpiCards() {
  return `<div class="kpis">` + HEADLINE.map((k, i) => `
    <article class="kpi${i === 0 ? " hot" : ""}">
      <div class="k-label">${esc(k.label)}</div>
      <div class="k-value">${esc(k.value)}</div>
      <div class="k-sub">${esc(k.sub)}</div>
      <p class="k-detail">${esc(k.detail)}</p>
    </article>`).join("") + `</div>`;
}

function hero(title, lede) {
  return `<section class="hero"><h1>${esc(title)}</h1><p class="lede">${lede}</p>
    <p class="updated">Country: ${esc(COUNTRY.name)} · Figures: ${esc(COUNTRY.sources)} · Updated ${esc(COUNTRY.updated)}</p></section>`;
}

/* ---------- Views ---------- */

let gdpRange = "all";
let sectorMode = "bars";
let provQuery = "", provRegion = "All", provSort = "pop-desc", provSelected = null;

function viewHome() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const growth = gdpRange === "all" ? GDP_GROWTH : gdpRange === "recent" ? GDP_GROWTH.slice(5) : GDP_GROWTH.slice(0, 5);
  return hero("Indonesia in numbers", `Population, economy, trade and provinces — the figures that describe
    the world's largest archipelago, gathered in one place and kept plain. Start with the headlines,
    then dig into <a href="#/population">population</a>, the <a href="#/economy">economy</a> or any of the
    <a href="#/provinces">38 provinces</a>.`)
  + kpiCards()
  + `<section class="panel"><div class="panel-head"><h3>Economic growth, year on year</h3><span class="src">BPS · %</span></div>
    <div class="controls" role="group" aria-label="Years shown">
      <label>Years:</label>
      <button class="btn${gdpRange === "all" ? " on" : ""}" data-range="all">2015–2024</button>
      <button class="btn${gdpRange === "recent" ? " on" : ""}" data-range="recent">2020–2024</button>
      <button class="btn${gdpRange === "early" ? " on" : ""}" data-range="early">2015–2019</button>
    </div>
    ${lineChart(growth, { unit: "%" })}
    <p class="section-note">Growth held above 5% in every year except the pandemic contraction of 2020 (−2.07%).
    2022 was the strongest year of the decade at 5.31%.</p></section>`
  + `<div class="grid2">
    <section class="panel"><div class="panel-head"><h3>Most populous provinces</h3><span class="src">BPS 2024 · millions</span></div>
    ${barChart(top10.map((p) => ({ label: p.name, v: p.pop })), { h: 300 })}
    <p class="section-note">Java holds about 55% of all Indonesians on 7% of the land.
    <a href="#/provinces">See all 38 provinces →</a></p></section>
    <section class="panel"><div class="panel-head"><h3>Age structure</h3><span class="src">BPS 2024 · % of population</span></div>
    ${barChart(AGE.map((a) => ({ label: a.group + " yrs", v: a.v })), { h: 300, unit: "%" })}
    <p class="section-note">Indonesia's demographic dividend: roughly two in three people are of
    working age (15–64). Median age is about 30 years.</p></section>
  </div>`
  + `<h2>Indonesia at a glance</h2>
  <div class="facts">` + FACTS.map((f) => `<div class="fact"><b>${esc(f.value)}</b><span>${esc(f.label)} — ${esc(f.sub)}</span></div>`).join("") + `</div>`;
}

function viewPopulation() {
  return hero("Population", `281.6 million people across 38 provinces and more than 17,000 islands.
    The population grows about 0.8% a year — slower than a decade ago — and keeps moving to the cities:
    58% of Indonesians now live in urban areas.`)
  + `<section class="panel"><div class="panel-head"><h3>Population, 2010–2024</h3><span class="src">BPS · millions</span></div>
    ${lineChart(POPULATION, { unit: "m" })}
    <p class="section-note">Census counts in 2010 (237.6m) and 2020 (270.2m); the rest are mid-year estimates.
    The 2024 figure, 281.6m, is the latest published estimate.</p></section>`
  + `<div class="grid2">
    <section class="panel"><div class="panel-head"><h3>Age structure</h3><span class="src">BPS 2024</span></div>
    ${barChart(AGE.map((a) => ({ label: a.group + " yrs", v: a.v })), { h: 280, unit: "%" })}
    <p class="section-note">${AGE.map((a) => `${a.group}: ${a.note}`).join(" · ")}.</p></section>
    <section class="panel"><div class="panel-head"><h3>Where people live</h3><span class="src">BPS 2024 · % of population</span></div>
    ${barChart([
      { label: "Java", v: 55.4 }, { label: "Sumatra", v: 21.7 }, { label: "Kalimantan", v: 6.1 },
      { label: "Sulawesi", v: 7.4 }, { label: "Nusa Tenggara", v: 5.5 }, { label: "Maluku & Papua", v: 3.9 },
    ], { h: 280, unit: "%" })}
    <p class="section-note">More than half the country lives on Java, the world's most populous island.
    Jakarta alone packs about 16,100 people into each square kilometre.</p></section>
  </div>`
  + `<section class="panel"><div class="panel-head"><h3>Provincial populations</h3><span class="src">BPS 2024 estimates</span></div>
    <p class="section-note">The full table lives on the <a href="#/provinces">Provinces</a> page — search, filter and sort it there.</p></section>`;
}

function viewEconomy() {
  const trade = TRADE[TRADE.length - 1];
  const sectorRows = [...SECTORS].sort((a, b) => b.v - a.v);
  return hero("Economy", `A Rp 22,139 trillion economy growing at 5.03% a year, driven by manufacturing,
    trade and agriculture. Exports reached US$ 264.7 billion in 2024 against US$ 233.7 billion of imports —
    a surplus of US$ 31.0 billion.`)
  + `<div class="kpis">` + [
    { label: "GDP 2024", value: "Rp 22,139 T", sub: "current prices" },
    { label: "Growth", value: "5.03%", sub: "2024, year on year" },
    { label: "Exports 2024", value: "US$ 264.7bn", sub: "trade surplus US$ 31.0bn" },
    { label: "Reserves", value: "US$ 155.7bn", sub: "foreign reserves, Dec 2024" },
  ].map((k) => `<article class="kpi"><div class="k-label">${k.label}</div><div class="k-value">${k.value}</div><div class="k-sub">${k.sub}</div></article>`).join("") + `</div>`
  + `<section class="panel"><div class="panel-head"><h3>GDP, 2015–2024</h3><span class="src">BPS · Rp trillion</span></div>
    ${lineChart(GDP_LEVEL, { unit: "" })}
    <p class="section-note">Nominal GDP nearly doubled in a decade, from Rp 11,526 trillion (2015) to
    Rp 22,139 trillion (2024). The 2020 dip is the pandemic year in current prices.</p></section>`
  + `<div class="grid2">
    <section class="panel"><div class="panel-head"><h3>Inflation</h3><span class="src">BPS · December, year on year</span></div>
    ${lineChart(INFLATION, { unit: "%" })}
    <p class="section-note">Inflation spiked to 5.51% in 2022 after fuel-subsidy reform, then fell back
    to 1.57% in 2024 — inside Bank Indonesia's target band.</p></section>
    <section class="panel"><div class="panel-head"><h3>Unemployment &amp; poverty</h3><span class="src">BPS · %</span></div>
    ${lineChart(UNEMPLOYMENT, { unit: "%" })}
    <p class="section-note">Open unemployment (August) fell from its 7.07% pandemic peak to 4.91% in 2024.
    Poverty (March) fell to 9.03% — 25.22 million people — its lowest on record.</p></section>
  </div>`
  + `<section class="panel"><div class="panel-head"><h3>What the economy is made of</h3><span class="src">BPS · % of GDP, 2024</span></div>
    <div class="controls" role="group" aria-label="Sector view">
      <label>Show as:</label>
      <button class="btn${sectorMode === "bars" ? " on" : ""}" data-sector="bars">Bars</button>
      <button class="btn${sectorMode === "donut" ? " on" : ""}" data-sector="donut">Donut</button>
    </div>
    ${sectorMode === "bars"
      ? barChart(sectorRows.map((s) => ({ label: s.name, v: s.v })), { h: 380, unit: "%" })
      : donut(sectorRows)}
    <p class="section-note">Manufacturing is the largest single sector at 18.9% of GDP; services together
    are more than half the economy. Agriculture still employs about 28% of workers.</p></section>`
  + `<section class="panel"><div class="panel-head"><h3>Trade, 2019–2024</h3><span class="src">BPS · US$ billion</span></div>
    ${barChart(TRADE.map((t) => ({ label: String(t.year), v: t.exports })), { h: 260, highlight: 5 })}
    <p class="section-note">Exports in ${trade.year}: US$ ${fmt(trade.exports, 1)}bn; imports US$ ${fmt(trade.imports, 1)}bn.
    The 2022 peak (US$ 291.9bn) rode high coal and palm-oil prices.</p></section>`;
}

function filteredProvinces() {
  let list = PROVINCES.filter((p) =>
    (provRegion === "All" || p.region === provRegion) &&
    p.name.toLowerCase().includes(provQuery.toLowerCase()));
  if (provSort === "pop-desc") list.sort((a, b) => b.pop - a.pop);
  if (provSort === "pop-asc") list.sort((a, b) => a.pop - b.pop);
  if (provSort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (provSort === "density") list.sort((a, b) => b.density - a.density);
  return list;
}

function viewProvinces() {
  const regions = ["All", ...new Set(PROVINCES.map((p) => p.region))];
  const list = filteredProvinces();
  const sel = provSelected ? PROVINCES.find((p) => p.name === provSelected) : null;
  const maxPop = Math.max(...PROVINCES.map((p) => p.pop));
  return hero("Provinces", `All 38 provinces, from West Java's 49.9 million people to South Papua's 0.6 million.
    Search, filter by island group, sort the table — and click any row to see that province's numbers.`)
  + `<section class="panel"><div class="panel-head"><h3>Find a province</h3><span class="src">BPS 2024 estimates · millions</span></div>
    <div class="controls">
      <input type="search" id="q" placeholder="Search provinces…" value="${esc(provQuery)}" aria-label="Search provinces">
      <label for="region">Island group:</label>
      <select id="region">${regions.map((r) => `<option${r === provRegion ? " selected" : ""}>${r}</option>`).join("")}</select>
      <label for="sort">Sort by:</label>
      <select id="sort">
        <option value="pop-desc"${provSort === "pop-desc" ? " selected" : ""}>Population ↓</option>
        <option value="pop-asc"${provSort === "pop-asc" ? " selected" : ""}>Population ↑</option>
        <option value="name"${provSort === "name" ? " selected" : ""}>Name A–Z</option>
        <option value="density"${provSort === "density" ? " selected" : ""}>Density ↓</option>
      </select>
      <span class="count">${list.length} of 38 provinces</span>
    </div>
    ${sel ? `<div class="panel detail"><h3>${esc(sel.name)}</h3>
      <p class="section-note" style="margin:0">Capital ${esc(sel.capital)} · ${esc(sel.region)} · 2024 estimate</p>
      <div class="detail-grid">
        <div class="d"><b>${fmt(sel.pop)}m</b><span>population</span></div>
        <div class="d"><b>${fmt((sel.pop / 281.6) * 100, 1)}%</b><span>share of Indonesia</span></div>
        <div class="d"><b>${sel.density.toLocaleString("en-US")}</b><span>people per km²</span></div>
        <div class="d"><b>${esc(sel.capital)}</b><span>capital city</span></div>
      </div></div>` : ""}
    <table><thead><tr><th>Province</th><th>Island group</th><th>Capital</th>
      <th class="num">Population</th><th class="num">Density /km²</th><th>Share</th></tr></thead>
    <tbody>${list.map((p) => `<tr data-prov="${esc(p.name)}">
      <td><strong>${esc(p.name)}</strong></td><td>${esc(p.region)}</td><td>${esc(p.capital)}</td>
      <td class="num">${fmt(p.pop)}m</td><td class="num">${p.density.toLocaleString("en-US")}</td>
      <td><span class="bar-cell"><span class="track"><span class="fill${p.name === "West Java" ? " hl" : ""}" style="width:${((p.pop / maxPop) * 100).toFixed(1)}%"></span></span>${fmt((p.pop / 281.6) * 100, 1)}%</span></td>
    </tr>`).join("") || `<tr><td colspan="6">No province matches “${esc(provQuery)}”. Try a different spelling.</td></tr>`}</tbody></table>
    <p class="section-note" style="margin-top:12px">Populations are 2024 mid-year estimates rounded to 0.1 million;
    densities are rounded people per km². Click a row for that province's detail card.</p></section>`;
}

function viewAbout() {
  return hero("About the data", `NusaStat is an independent site that presents Indonesia's official statistics
    in plain language. It is not affiliated with BPS or any government body.`)
  + `<section class="panel"><h3>Where the figures come from</h3>
    <ul class="about-list">
      <li><b>Population, GDP, inflation, unemployment, poverty, trade, provinces</b> — Badan Pusat Statistik (BPS), Statistics Indonesia, published releases 2010–2024.</li>
      <li><b>Foreign reserves</b> — Bank Indonesia, December 2024.</li>
      <li><b>Human Development Index and life expectancy</b> — BPS 2024, consistent with UNDP's Human Development Report.</li>
      <li><b>Islands, regencies and land area</b> — BPS geographical tables.</li>
    </ul>
    <div class="callout"><p><b>How to read the numbers.</b> Each chart names its source and year.
    Provincial populations are 2024 mid-year estimates rounded to 0.1 million, so their sum may differ
    slightly from the national total. Growth and inflation are year-on-year rates; GDP is in current prices
    unless labelled otherwise.</p></div></section>`
  + `<section class="panel"><h3>About this site</h3>
    <p class="section-note">NusaStat is a static site: four pages, hand-drawn charts, no build step, no account,
    no tracking and no network request — every figure ships in its own files, so it works offline on a desktop
    and on a phone. The design, text and charts are original.</p>
    <p class="section-note">Sections: <a href="#/">Overview</a> · <a href="#/population">Population</a> ·
    <a href="#/economy">Economy</a> · <a href="#/provinces">Provinces</a></p></section>`;
}

/* ---------- Router ---------- */

const ROUTES = { home: viewHome, population: viewPopulation, economy: viewEconomy, provinces: viewProvinces, about: viewAbout };

function render() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "");
  const key = ROUTES[hash] ? hash : "home";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
  app.innerHTML = ROUTES[key]();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener("click", (e) => {
  const rangeBtn = e.target.closest("[data-range]");
  if (rangeBtn) { gdpRange = rangeBtn.dataset.range; render(); return; }
  const sectorBtn = e.target.closest("[data-sector]");
  if (sectorBtn) { sectorMode = sectorBtn.dataset.sector; render(); return; }
  const row = e.target.closest("tr[data-prov]");
  if (row) {
    provSelected = provSelected === row.dataset.prov ? null : row.dataset.prov;
    render();
    const detail = app.querySelector(".detail");
    if (detail) detail.scrollIntoView({ block: "nearest" });
  }
});

app.addEventListener("input", (e) => {
  if (e.target.id === "q") {
    provQuery = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const q = document.getElementById("q");
    if (q) { q.focus(); q.setSelectionRange(pos, pos); }
  }
});

app.addEventListener("change", (e) => {
  if (e.target.id === "region") { provRegion = e.target.value; render(); }
  if (e.target.id === "sort") { provSort = e.target.value; render(); }
});

window.addEventListener("hashchange", render);
render();
