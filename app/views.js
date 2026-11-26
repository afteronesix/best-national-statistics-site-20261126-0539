// Page views for NusaStat. Each view is a function returning an HTML string;
// charts are mounted into placeholders after render so the SVG builders in
// charts.js can run against the live DOM.
import { HEADLINE, GDP, POPULATION, PYRAMID, AGE_SHARE, SECTORS, INFLATION, POVERTY, UNEMPLOYMENT, TRADE, PROVINCES, SOURCES, GEOGRAPHY } from './data.js';
import { lineChart, barChart, pyramid, donut, rankedBars } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function kpiCard(k) {
  return `<article class="kpi"><p class="kpi-label">${esc(k.label)}</p>
    <p class="kpi-value">${esc(k.value)}</p>
    <p class="kpi-sub">${esc(k.sub)}</p>
    <p class="kpi-delta">${esc(k.delta)}</p>
    <p class="kpi-src">Source: ${esc(k.source)}</p></article>`;
}

function mount(id, node) {
  const host = document.getElementById(id);
  if (host) host.replaceChildren(node);
}

export function viewOverview() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official-style national statistics · Updated 26 November 2026</p>
    <h1>Indonesia in Numbers</h1>
    <p class="lede">283.5 million people, 38 provinces, 17,508 islands — one page for every
    figure that matters, each with its source and year. No account, no tracking, no paywall:
    the numbers, the charts and the tables, free to read and to download.</p>
    <div class="hero-actions">
      <a class="btn primary" href="#/population">Explore the population →</a>
      <a class="btn" href="#/regions">Browse all 38 provinces →</a>
      <a class="btn" href="#/sources">How the figures are sourced</a>
    </div>
  </section>
  <section class="kpis">${HEADLINE.map(kpiCard).join('')}</section>
  <section class="grid-2">
    <article class="card">
      <h2>GDP, 2015–2024</h2>
      <p class="card-note">Nominal GDP in US$ billion (World Bank) — the economy grew every year
      except the pandemic year 2020, and passed $1.3 trillion in 2022.</p>
      <div class="chart" id="chart-gdp"></div>
      <p class="card-src">Source: World Bank WDI, 2024 · Real growth: BPS</p>
    </article>
    <article class="card">
      <h2>Population, 2015–2024</h2>
      <p class="card-note">Indonesia passed 280 million people in 2023 and is the world's
      fourth most populous country, behind India, China and the United States.</p>
      <div class="chart" id="chart-pop"></div>
      <p class="card-src">Source: World Bank WDI, 2024</p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Largest provinces</h2>
      <p class="card-note">Three provinces on Java hold more than half the country: West Java
      alone has 50.35 million people — more than Spain.</p>
      <div class="chart" id="chart-provinces"></div>
      <p class="card-src">Source: BPS provincial projections, mid-2024</p>
    </article>
    <article class="card">
      <h2>At a glance</h2>
      <table class="facts">
        ${GEOGRAPHY.map((g) => `<tr><th>${esc(g.label)}</th><td>${esc(g.value)}</td><td class="src">${esc(g.source)}</td></tr>`).join('')}
      </table>
      <h3 class="subhead">Trade &amp; work, 2024</h3>
      <table class="facts">
        ${TRADE.map((g) => `<tr><th>${esc(g.label)}</th><td>${esc(g.value)}</td><td class="src">${esc(g.source)}</td></tr>`).join('')}
      </table>
    </article>
  </section>
  <section class="card wide">
    <h2>What changed in 2024</h2>
    <ul class="findings">
      <li><strong>Growth stayed above 5%.</strong> Real GDP grew 5.03% — the fourth straight year at or above 5% since the pandemic rebound (BPS).</li>
      <li><strong>Poverty fell below 9%.</strong> 8.57% of people lived below the national poverty line in September 2024, down from 9.36% a year earlier (BPS).</li>
      <li><strong>Unemployment at a decade low.</strong> Open unemployment fell to 4.91% in August 2024, the lowest since 2015 (BPS Sakernas).</li>
      <li><strong>Prices were calm.</strong> Inflation ended 2024 at 1.57%, the lowest annual rate in the ten-year series (BPS).</li>
    </ul>
  </section>`;
}

export function afterOverview() {
  mount('chart-gdp', lineChart(GDP.map((d) => ({ year: d.year, v: d.usd })), { label: 'GDP 2015-2024, US$ billion', unit: '', dp: 0 }));
  mount('chart-pop', barChart(POPULATION.map((d) => ({ label: String(d.year).slice(2), v: d.pop })), { label: 'Population 2015-2024, millions', unit: 'm', dp: 0 }));
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  mount('chart-provinces', rankedBars(top.map((p) => ({ label: p.name, v: p.pop })), { label: 'Largest provinces by population, millions', unit: 'm', dp: 1 }));
}

export function viewPopulation() {
  const totalM = PYRAMID.reduce((s, r) => s + r.m, 0);
  const totalF = PYRAMID.reduce((s, r) => s + r.f, 0);
  return `
  <section class="page-head">
    <p class="eyebrow">People · Population</p>
    <h1>Who lives in Indonesia</h1>
    <p class="lede">283.5 million people in 2024 (World Bank). The pyramid below is wide at the
    bottom and narrows steadily — a young country: a quarter of the population is under 15,
    and only 7.3% is 65 or older.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Population pyramid, 2024</h2>
      <p class="card-note">Millions of people in each five-year age group. Male left, female right.</p>
      <div class="chart" id="chart-pyramid"></div>
      <p class="card-src">Source: BPS age structure, 2024 (rounded; ${totalM.toFixed(1)}m male + ${totalF.toFixed(1)}m female)</p>
    </article>
    <article class="card">
      <h2>Age structure</h2>
      <table class="facts big">
        ${AGE_SHARE.map((a) => `<tr><th>${esc(a.group)}</th><td><strong>${a.share}%</strong></td><td>${esc(a.note)}</td></tr>`).join('')}
      </table>
      <h3 class="subhead">What the shape means</h3>
      <ul class="findings">
        <li><strong>Demographic dividend:</strong> 68.1% of people are of working age (15–64) — about 2.8 workers for every child or older person.</li>
        <li><strong>Still growing:</strong> the 0–4 group (22.7m) is larger than the 65+ group (20.7m), so the population keeps rising even as fertility falls to 2.1 children per woman (World Bank, 2023).</li>
        <li><strong>Ageing slowly:</strong> the 65+ share was 5.9% in 2015 and 7.3% in 2024 — ageing, but far slower than Japan (29%) or China (14%).</li>
      </ul>
      <h3 class="subhead">Growth, 2015–2024</h3>
      <div class="chart" id="chart-popgrowth"></div>
      <p class="card-src">Source: World Bank WDI, 2024</p>
    </article>
  </section>
  <section class="card wide">
    <h2>Density and distribution</h2>
    <p>Indonesia averages about 148 people per km² of land, but the average hides the real story:
    Java — 7% of the land — holds 56% of the people, while Papua — 22% of the land — holds under 2%.
    That is why the <a href="#/regions">province explorer</a> matters: national averages describe
    nobody in particular. Population density in Jakarta exceeds 15,000 people per km²; in
    Highland Papua it is below 30.</p>
  </section>`;
}

export function afterPopulation() {
  mount('chart-pyramid', pyramid(PYRAMID));
  mount('chart-popgrowth', lineChart(POPULATION.map((d) => ({ year: d.year, v: d.pop })), { label: 'Population 2015-2024', unit: 'm', dp: 0, min: 240 }));
}

export function viewEconomy() {
  return `
  <section class="page-head">
    <p class="eyebrow">Money · Economy</p>
    <h1>A $1.4 trillion economy</h1>
    <p class="lede">GDP reached $1,396 billion in 2024 (World Bank), growing 5.03% in real terms (BPS).
    Manufacturing is the largest sector at 18.7% of GDP; services together are more than half.
    Use the switch below the chart to move between the size of the economy and its growth rate.</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2 id="gdp-title">GDP in US$ billion</h2>
      <div class="switch" role="group" aria-label="GDP chart measure">
        <button id="gdp-usd" class="switch-btn active" type="button">Size ($bn)</button>
        <button id="gdp-growth" class="switch-btn" type="button">Growth (%)</button>
      </div>
      <div class="chart" id="chart-gdp2"></div>
      <p class="card-src">Source: World Bank WDI (nominal) · BPS (real growth)</p>
    </article>
    <article class="card">
      <h2>What the economy makes</h2>
      <p class="card-note">Share of GDP by sector, 2024 (BPS). Hover or tap a slice's legend row to read it.</p>
      <div class="donut-wrap"><div class="chart" id="chart-sectors"></div>
      <ul class="legend">${SECTORS.map((s, i) => `<li><span class="sw" style="background:${['#0b6b5d', '#e8a33d', '#3d7ea6', '#7a5c9e', '#c65b4e', '#5a8a4f', '#8a6d3b', '#4f6d7a', '#a67c52', '#6b8e7a', '#9aa38f'][i]}"></span>${esc(s.name)} <strong>${s.share}%</strong></li>`).join('')}</ul></div>
      <p class="card-src">Source: BPS, GDP by industry, 2024</p>
    </article>
  </section>
  <section class="grid-3">
    <article class="card">
      <h2>Inflation, % a year</h2>
      <div class="chart" id="chart-inflation"></div>
      <p class="card-src">BPS, Dec year-on-year. 2024: 1.57% — lowest in the series.</p>
    </article>
    <article class="card">
      <h2>Poverty, % of people</h2>
      <div class="chart" id="chart-poverty"></div>
      <p class="card-src">BPS, September. 2024: 8.57% — 24.06 million people.</p>
    </article>
    <article class="card">
      <h2>Unemployment, % of labour force</h2>
      <div class="chart" id="chart-unemp"></div>
      <p class="card-src">BPS Sakernas, August. 2024: 4.91% — lowest since 2015.</p>
    </article>
  </section>
  <section class="card wide">
    <h2>Trade</h2>
    <p>Indonesia exported $264.7 billion of goods in 2024 and imported $233.7 billion — a $31.0 billion
    surplus, the fifth straight yearly surplus (BPS). Foreign direct investment was $24.2 billion
    (World Bank). The labour force was 149.7 million people in August 2024, with 70.6% of
    working-age people in work or looking for it (BPS Sakernas).</p>
  </section>`;
}

export function afterEconomy() {
  const usdBtn = document.getElementById('gdp-usd');
  const growthBtn = document.getElementById('gdp-growth');
  const title = document.getElementById('gdp-title');
  const drawUsd = () => {
    title.textContent = 'GDP in US$ billion';
    usdBtn.classList.add('active'); growthBtn.classList.remove('active');
    mount('chart-gdp2', lineChart(GDP.map((d) => ({ year: d.year, v: d.usd })), { label: 'GDP US$ billion', unit: '', dp: 0 }));
  };
  const drawGrowth = () => {
    title.textContent = 'Real GDP growth, % a year';
    growthBtn.classList.add('active'); usdBtn.classList.remove('active');
    mount('chart-gdp2', lineChart(GDP.map((d) => ({ year: d.year, v: d.growth })), { label: 'Real GDP growth %', unit: '%', dp: 2, min: -3 }));
  };
  usdBtn.addEventListener('click', drawUsd);
  growthBtn.addEventListener('click', drawGrowth);
  drawUsd();
  mount('chart-sectors', donut(SECTORS, { center: '100%', label: 'GDP by sector 2024' }));
  mount('chart-inflation', lineChart(INFLATION, { label: 'Inflation %', unit: '%', dp: 2, min: 0 }));
  mount('chart-poverty', lineChart(POVERTY, { label: 'Poverty %', unit: '%', dp: 2, min: 0 }));
  mount('chart-unemp', lineChart(UNEMPLOYMENT, { label: 'Unemployment %', unit: '%', dp: 2, min: 0 }));
}

export function viewRegions(state) {
  const q = (state.q || '').toLowerCase();
  const island = state.island || 'All';
  const sort = state.sort || 'pop';
  let rows = PROVINCES.filter((p) => (!q || p.name.toLowerCase().includes(q)) && (island === 'All' || p.island === island));
  if (sort === 'pop') rows = [...rows].sort((a, b) => b.pop - a.pop);
  if (sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'hdi') rows = [...rows].sort((a, b) => b.hdi - a.hdi);
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  const total = rows.reduce((s, p) => s + p.pop, 0);
  return `
  <section class="page-head">
    <p class="eyebrow">Places · Regions</p>
    <h1>All 38 provinces</h1>
    <p class="lede">Search, filter by island and sort the table — every row is a province with its
    mid-2024 population (BPS projection) and its Human Development Index (BPS, 2024).
    Jakarta's HDI of 82.44 leads the country; Highland Papua's 60.73 is the lowest.</p>
  </section>
  <section class="card wide">
    <div class="controls">
      <label class="search">Search a province
        <input id="region-search" type="search" placeholder="e.g. Jawa, Papua, Bali…" value="${esc(state.q || '')}" autocomplete="off">
      </label>
      <label>Island
        <select id="region-island">${islands.map((i) => `<option ${i === island ? 'selected' : ''}>${esc(i)}</option>`).join('')}</select>
      </label>
      <label>Sort by
        <select id="region-sort">
          <option value="pop" ${sort === 'pop' ? 'selected' : ''}>Population (largest first)</option>
          <option value="name" ${sort === 'name' ? 'selected' : ''}>Name (A–Z)</option>
          <option value="hdi" ${sort === 'hdi' ? 'selected' : ''}>HDI (highest first)</option>
        </select>
      </label>
      <button id="region-csv" class="btn primary" type="button">Download this table (CSV)</button>
    </div>
    <p class="result-count">${rows.length} province${rows.length === 1 ? '' : 's'} · ${total.toFixed(2)} million people in this selection</p>
    <div class="table-wrap">
    <table class="data">
      <thead><tr><th>#</th><th>Province</th><th>Island</th><th>Population (m)</th><th>Share of Indonesia</th><th>HDI 2024</th></tr></thead>
      <tbody>
      ${rows.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.island)}</td><td>${p.pop.toFixed(2)}</td><td>${((p.pop / 283.5) * 100).toFixed(1)}%</td><td>${p.hdi.toFixed(2)}</td></tr>`).join('') || '<tr><td colspan="6">No province matches that search. Try clearing it.</td></tr>'}
      </tbody>
    </table>
    </div>
    <p class="card-src">Sources: BPS provincial population projections, mid-2024; BPS Human Development Index 2024. Provincial populations are rounded and may not sum exactly to the national total.</p>
  </section>
  <section class="card wide">
    <h2>Compare two provinces</h2>
    <p class="card-note">Pick any two provinces and see their populations and HDI side by side.</p>
    <div class="controls">
      <label>First <select id="cmp-a">${PROVINCES.map((p) => `<option ${p.name === (state.cmpA || 'West Java') ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
      <label>Second <select id="cmp-b">${PROVINCES.map((p) => `<option ${p.name === (state.cmpB || 'Jakarta') ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
    </div>
    <div id="cmp-out" class="compare"></div>
  </section>`;
}

export function afterRegions(state, rerender) {
  const search = document.getElementById('region-search');
  const island = document.getElementById('region-island');
  const sort = document.getElementById('region-sort');
  search.addEventListener('input', () => rerender({ ...state, q: search.value }));
  island.addEventListener('change', () => rerender({ ...state, island: island.value }));
  sort.addEventListener('change', () => rerender({ ...state, sort: sort.value }));
  document.getElementById('region-csv').addEventListener('click', () => {
    const q = (state.q || '').toLowerCase();
    const isl = state.island || 'All';
    const rows = PROVINCES.filter((p) => (!q || p.name.toLowerCase().includes(q)) && (isl === 'All' || p.island === isl));
    const csv = 'Province,Island,Population_millions_2024,HDI_2024\n' + rows.map((p) => `${p.name},${p.island},${p.pop},${p.hdi}`).join('\n') + '\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'nusastat-provinces-2024.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const drawCmp = () => {
    const a = PROVINCES.find((p) => p.name === document.getElementById('cmp-a').value);
    const b = PROVINCES.find((p) => p.name === document.getElementById('cmp-b').value);
    const host = document.getElementById('cmp-out');
    host.innerHTML = `
      <div class="cmp-card"><h3>${esc(a.name)}</h3>
        <p class="cmp-big">${a.pop.toFixed(2)}m people</p>
        <p>Island: ${esc(a.island)} · HDI ${a.hdi.toFixed(2)}</p>
        <p>${a.name === b.name ? 'Same province picked twice — pick a different second province to compare.' : (a.pop > b.pop ? `${(a.pop / b.pop).toFixed(1)}× the population of ${esc(b.name)}.` : `${(b.pop / a.pop).toFixed(1)}× smaller than ${esc(b.name)}.`)} ${a.hdi > b.hdi ? `Its HDI is ${(a.hdi - b.hdi).toFixed(2)} points higher.` : a.hdi < b.hdi ? `Its HDI is ${(b.hdi - a.hdi).toFixed(2)} points lower.` : 'Their HDI is equal.'}</p></div>
      <div class="cmp-card"><h3>${esc(b.name)}</h3>
        <p class="cmp-big">${b.pop.toFixed(2)}m people</p>
        <p>Island: ${esc(b.island)} · HDI ${b.hdi.toFixed(2)}</p>
        <p>${b.pop > a.pop ? `${(b.pop / a.pop).toFixed(1)}× the population of ${esc(a.name)}.` : b.pop < a.pop ? `${(a.pop / b.pop).toFixed(1)}× smaller than ${esc(a.name)}.` : 'Same population as the first pick.'}</p></div>`;
  };
  document.getElementById('cmp-a').addEventListener('change', (e) => { state.cmpA = e.target.value; drawCmp(); });
  document.getElementById('cmp-b').addEventListener('change', (e) => { state.cmpB = e.target.value; drawCmp(); });
  drawCmp();
}

export function viewSources() {
  return `
  <section class="page-head">
    <p class="eyebrow">About · Sources &amp; method</p>
    <h1>Where every number comes from</h1>
    <p class="lede">A statistics site is only as good as its sources. Every figure on NusaStat names
    the publication it came from and the year it describes. Nothing here is estimated by us,
    modelled, or copied from another statistics site.</p>
  </section>
  <section class="card wide">
    <h2>Sources</h2>
    <table class="data">
      <thead><tr><th>Figures</th><th>Source publication</th><th>Publisher's site</th></tr></thead>
      <tbody>
      ${SOURCES.map((s) => `<tr><td>${esc(s.figure)}</td><td>${esc(s.source)}</td><td>${esc(s.link)}</td></tr>`).join('')}
      </tbody>
    </table>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Method notes</h2>
      <ul class="findings">
        <li><strong>Years are reference years.</strong> A figure labelled 2024 describes the calendar year 2024, or the September/August 2024 survey round where the source says so.</li>
        <li><strong>Two unemployment measures exist.</strong> We use BPS open unemployment (4.91%, Aug 2024). The ILO-modelled rate the World Bank publishes (3.3%) counts differently; it is not the same number.</li>
        <li><strong>Provincial figures are projections.</strong> BPS projects provincial populations between censuses; the 2024 values are rounded to 0.01 million and do not sum exactly to the national total.</li>
        <li><strong>Money is nominal unless marked real.</strong> GDP in US dollars uses the World Bank's current-price series; growth rates are real (constant-price) from BPS.</li>
      </ul>
    </article>
    <article class="card">
      <h2>About NusaStat</h2>
      <p>NusaStat is an independent, original statistics explorer built for readers who want
      Indonesia's headline numbers without wading through PDF yearbooks. It is not affiliated
      with Statistics Indonesia (BPS), the World Bank or APJII, and it copies no other site's
      brand, text or images. The site is a set of static files: it makes no network requests,
      stores nothing about its visitors, and works offline once downloaded.</p>
      <p><strong>Coverage:</strong> national headline indicators, population structure, the economy
      by sector and over time, and all 38 provinces. <strong>Currency:</strong> figures are for 2024
      unless a chart or table says otherwise; the page was updated 26 November 2026.</p>
      <p><a class="btn primary" href="#/">Back to the overview →</a></p>
    </article>
  </section>`;
}
