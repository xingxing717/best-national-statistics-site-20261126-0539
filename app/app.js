/* Japan in Numbers — router, page renderers and controls. */
'use strict';

var app = document.getElementById('app');
var navLinks = Array.prototype.slice.call(document.querySelectorAll('#mainNav a'));
var sortState = {};   /* table id -> {key, dir} */
var regionFilter = 'All';
var overviewMetric = 'population';

/* ---------- small helpers ---------- */

function kpiCard(k) {
  var tone = k.tone === 'up' ? 'up' : (k.tone === 'down' ? 'down' : 'flat');
  return '<div class="card kpi-card"><div class="kpi-label">' + esc(k.label) + '</div>' +
    '<div class="kpi-value">' + esc(k.value) + ' <small>' + esc(k.sub) + '</small></div>' +
    '<div class="kpi-delta ' + tone + '">' + esc(k.delta) + '</div>' +
    '<div class="kpi-src">' + esc(k.src) + '</div></div>';
}

function factList(facts) {
  var out = '<ul class="stat-list">';
  facts.forEach(function (f) {
    out += '<li><span>' + esc(f.label) + '<br><span class="src">' + esc(f.note) + '</span></span><b>' +
      esc(f.value) + '</b></li>';
  });
  return out + '</ul><p class="src">Source: ' + esc(facts[0].src) + ' and as listed per row in the data tables.</p>';
}

function seriesTable(key) {
  var s = JN.series[key];
  var rows = JN.years.map(function (y, i) {
    return { year: y, value: s.values[i] };
  });
  return dataTable('tbl-' + key,
    [{ key: 'year', label: 'Year', num: true }, { key: 'value', label: s.label, num: true, fmt: function (v) { return fmt(v, 1); } }],
    rows) + '<p class="src">Source: ' + esc(s.src) + ', 2015–2024.</p>';
}

/* Sort a table's rows in place when its header button is clicked. */
function sortTable(tableId, key) {
  var table = document.getElementById(tableId);
  if (!table) return;
  var st = sortState[tableId] || {};
  var dir = (st.key === key && st.dir === 1) ? -1 : 1;
  sortState[tableId] = { key: key, dir: dir };
  var tbody = table.tBodies[0];
  var rows = Array.prototype.slice.call(tbody.rows);
  rows.sort(function (a, b) {
    var av = cellVal(a, key), bv = cellVal(b, key);
    var an = parseFloat(av), bn = parseFloat(bv);
    if (!isNaN(an) && !isNaN(bn)) return (an - bn) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });
  rows.forEach(function (r) { tbody.appendChild(r); });
  Array.prototype.forEach.call(table.querySelectorAll('th button'), function (btn) {
    var arrow = btn.querySelector('span');
    if (arrow) arrow.textContent = (btn.getAttribute('data-key') === key) ? (dir === 1 ? '↑' : '↓') : '↕';
  });
}

function cellVal(row, key) {
  var idx = -1;
  var table = row.closest('table');
  Array.prototype.forEach.call(table.querySelectorAll('th button'), function (btn, i) {
    if (btn.getAttribute('data-key') === key) idx = i;
  });
  if (idx < 0) return '';
  var cell = row.cells[idx];
  return cell.getAttribute('data-value') || cell.textContent;
}

/* ---------- pages ---------- */

function pageOverview() {
  var cards = JN.headline.map(kpiCard).join('');
  var metric = JN.series[overviewMetric];
  var tabs = ['population', 'gdpGrowth', 'cpi', 'unemployment'].map(function (k) {
    return '<button type="button" data-metric="' + k + '" aria-pressed="' + (k === overviewMetric) + '">' +
      esc(JN.series[k].label) + '</button>';
  }).join('');
  var releases = JN.releases.map(function (r) {
    return '<div class="release"><span class="date">' + esc(r.date) + '</span><p>' + esc(r.text) +
      '<span class="src">Source: ' + esc(r.src) + '</span></p></div>';
  }).join('');
  return '<p class="kicker">Japan &middot; National statistics atlas</p>' +
    '<h1>Japan in numbers</h1>' +
    '<p class="lede">One country, one atlas: population, the economy, work, prices, trade and the regions — ' +
    'every figure with its publisher and year, nothing invented, nothing left as a placeholder.</p>' +
    '<div class="grid kpi">' + cards + '</div>' +
    '<h2>Ten years at a glance</h2>' +
    '<p>Pick a series. The chart and the table below it change together; both come from the same published series.</p>' +
    '<div class="tabs" role="group" aria-label="Choose a series">' + tabs + '</div>' +
    '<div class="chart-box"><h3>' + esc(metric.label) + ', 2015–2024</h3>' +
    lineChart(JN.years, metric.values, { label: metric.label, unit: metric.unit, decimals: 1, zeroBase: overviewMetric === 'gdpNominal' }) +
    '<p class="src">Source: ' + esc(metric.src) + '.</p></div>' +
    seriesTable(overviewMetric) +
    '<div class="grid two"><div><h2>Latest releases</h2>' + releases + '</div>' +
    '<div><h2>Start exploring</h2><div class="quicklinks">' +
    '<a href="#/population"><b>Population</b><span>124.0m people, ageing fast — age structure and fertility.</span></a>' +
    '<a href="#/economy"><b>Economy</b><span>$4.19tn GDP, debt at 251% of GDP, and the sectors behind it.</span></a>' +
    '<a href="#/labour"><b>Labour</b><span>2.5% unemployment and 1.25 jobs per applicant.</span></a>' +
    '<a href="#/prices"><b>Prices</b><span>Inflation back above 2% after decades near zero.</span></a>' +
    '<a href="#/trade"><b>Trade</b><span>Record ¥107.9tn of exports — and a ¥5.3tn deficit.</span></a>' +
    '<a href="#/regions"><b>Regions</b><span>Tokyo holds 14.18m people; 45 prefectures shrank in 2024.</span></a>' +
    '</div></div></div>';
}

function pagePopulation() {
  var bars = barChart(JN.demography.ageShares2024.map(function (a) {
    return { label: a.group, value: a.share, valueLabel: a.share.toFixed(1) + '%' };
  }), { max: 100, decimals: 1, colors: ['#1d3557', '#0f766e', '#c0392b'] });
  var facts = JN.demography.facts.map(function (f) {
    return '<li><span>' + esc(f.label) + '<br><span class="src">' + esc(f.note) + '</span></span><b>' +
      esc(f.value) + '</b></li>';
  }).join('');
  return '<p class="kicker">People</p><h1>Population &amp; demographics</h1>' +
    '<p class="lede">Japan’s population has fallen every year since 2008. It peaked at 128.1 million and stood at ' +
    '124.0 million in 2024 — and nearly three in ten residents are now 65 or older.</p>' +
    '<div class="chart-box"><h3>Population, 2015–2024 (million)</h3>' +
    lineChart(JN.years, JN.series.population.values, { label: 'Population', unit: 'million', decimals: 1 }) +
    '<p class="src">Source: ' + esc(JN.series.population.src) + '.</p></div>' +
    '<div class="grid two"><div class="card"><h3>Age structure, 2024</h3>' + bars +
    '<p class="src">Source: ' + esc(JN.demography.ageSrc) + '. Shares sum to 100%.</p></div>' +
    '<div class="card"><h3>The shape of the decline</h3><ul class="stat-list">' + facts + '</ul></div></div>' +
    '<h2>Population by year</h2>' + seriesTable('population') +
    '<div class="note"><strong>Reading the numbers:</strong> the 2024 total of 124.0 million is the World Bank series. ' +
    'The Statistics Bureau’s own estimate at 1 October 2024 was 123.8 million — the small gap is the difference between ' +
    'a mid-year series and a 1-October point estimate, not an error. See Methodology.</div>';
}

function pageEconomy() {
  var donut = donutChart(JN.economy.sectors2023.map(function (s, i) {
    return { label: s.sector, share: s.share, color: ['#1d3557', '#0f766e', '#c0392b'][i] };
  }), { label: 'GDP by sector' });
  var legend = JN.economy.sectors2023.map(function (s, i) {
    return '<span><i style="background:' + ['#1d3557', '#0f766e', '#c0392b'][i] + '"></i>' + esc(s.sector) + ' — about ' + s.share + '%</span>';
  }).join('');
  var facts = JN.economy.facts.map(function (f) {
    return '<li><span>' + esc(f.label) + '<br><span class="src">' + esc(f.note) + '</span></span><b>' +
      esc(f.value) + '</b></li>';
  }).join('');
  return '<p class="kicker">Output</p><h1>Economy &amp; GDP</h1>' +
    '<p class="lede">Japan is the world’s fourth-largest economy. In dollar terms GDP fell in 2024 — ' +
    'mostly the weak yen — while in real terms the economy shrank 0.2%.</p>' +
    '<div class="chart-box"><h3>GDP, nominal, 2015–2024 (US$ trillion)</h3>' +
    lineChart(JN.years, JN.series.gdpNominal.values, { label: 'Nominal GDP', unit: 'US$ trillion', decimals: 2 }) +
    '<p class="src">Source: ' + esc(JN.series.gdpNominal.src) + '. Dollar GDP moves with the yen; see the growth chart for the real economy.</p></div>' +
    '<div class="chart-box"><h3>Real GDP growth, 2015–2024 (% a year)</h3>' +
    lineChart(JN.years, JN.series.gdpGrowth.values, { label: 'Real GDP growth', unit: '%', decimals: 1 }) +
    '<p class="src">Source: ' + esc(JN.series.gdpGrowth.src) + '. The 2020 trough (−4.3%) is the pandemic contraction; 2021 (+3.6%) the rebound.</p></div>' +
    '<div class="grid two"><div class="card"><h3>What the economy makes</h3><div style="text-align:center">' + donut +
    '</div><div class="legend">' + legend + '</div><p class="src">' + esc(JN.economy.sectorsNote) + '</p></div>' +
    '<div class="card"><h3>Key facts</h3><ul class="stat-list">' + facts + '</ul></div></div>' +
    '<h2>GDP by year</h2>' + seriesTable('gdpNominal') +
    '<h2>Growth by year</h2>' + seriesTable('gdpGrowth');
}

function pageLabour() {
  var facts = JN.labour.facts.map(function (f) {
    return '<li><span>' + esc(f.label) + '<br><span class="src">' + esc(f.note) + '</span></span><b>' +
      esc(f.value) + '</b></li>';
  }).join('');
  return '<p class="kicker">Work</p><h1>Labour market</h1>' +
    '<p class="lede">Japan’s unemployment rate has sat between 2% and 3% for a decade — low by any international ' +
    'standard — while employers report more openings than applicants.</p>' +
    '<div class="chart-box"><h3>Unemployment rate, 2015–2024 (% of labour force)</h3>' +
    lineChart(JN.years, JN.series.unemployment.values, { label: 'Unemployment rate', unit: '%', decimals: 1 }) +
    '<p class="src">Source: ' + esc(JN.series.unemployment.src) + '.</p></div>' +
    '<div class="grid two"><div class="card"><h3>Labour force, 2024</h3><ul class="stat-list">' + facts + '</ul></div>' +
    '<div><div class="callout"><h3>Why unemployment stays low</h3><p>With the working-age population shrinking every year, ' +
    'employers compete for fewer workers: the job-openings ratio has stayed above 1.0 since 2014, meaning more vacancies ' +
    'than jobseekers. The cost is visible elsewhere — long hours and a large part-time workforce — rather than in the ' +
    'headline rate.</p></div>' +
    '<div class="note" style="margin-top:14px"><strong>Note:</strong> the 2024 unemployment rate of 2.5% is the annual ' +
    'average from the Labour Force Survey; monthly seasonally adjusted readings during the year ranged from 2.4% to 2.7%.</div></div></div>' +
    '<h2>Unemployment by year</h2>' + seriesTable('unemployment');
}

function pagePrices() {
  return '<p class="kicker">Prices</p><h1>Prices &amp; inflation</h1>' +
    '<p class="lede">After two decades in which prices barely moved — often falling — Japan’s consumer inflation ' +
    'jumped to 2.5% in 2022 and has stayed above 2% since, driven first by energy and the weak yen, then by food and wages.</p>' +
    '<div class="chart-box"><h3>Consumer price inflation, 2015–2024 (% a year)</h3>' +
    lineChart(JN.years, JN.series.cpi.values, { label: 'CPI inflation', unit: '%', decimals: 1 }) +
    '<p class="src">Source: ' + esc(JN.series.cpi.src) + '. The dashed red line is zero — prices fell in 2016 and 2021.</p></div>' +
    '<div class="grid two"><div class="card"><h3>Three eras in one chart</h3>' +
    '<ul class="stat-list"><li><span>2015–2021 — near zero</span><b>−0.2% to 1.0%</b></li>' +
    '<li><span>2022 — the break</span><b>2.5%</b></li>' +
    '<li><span>2023 — the peak</span><b>3.3%</b></li>' +
    '<li><span>2024 — easing, still above target</span><b>2.7%</b></li></ul>' +
    '<p class="src">Bank of Japan price-stability target: 2%.</p></div>' +
    '<div class="callout"><h3>What to watch</h3><p>The Bank of Japan targets 2% inflation. With 2024 at 2.7%, the question ' +
    'for 2025–26 is whether wage growth — the spring wage round delivered about 5% in 2024 — keeps inflation near target ' +
    'without another energy shock.</p></div></div>' +
    '<h2>Inflation by year</h2>' + seriesTable('cpi');
}

function pageTrade() {
  var flow = barChart([
    { label: 'Exports', value: JN.trade.exportsYen, valueLabel: '¥' + JN.trade.exportsYen.toFixed(1) + 'tn' },
    { label: 'Imports', value: JN.trade.importsYen, valueLabel: '¥' + JN.trade.importsYen.toFixed(1) + 'tn' },
  ], { max: 120, colors: ['#0f766e', '#c0392b'] });
  var partners = dataTable('tbl-partners',
    [{ key: 'partner', label: 'Export market' },
     { key: 'exportsUsd', label: 'Goods exports (US$ bn)', num: true, fmt: function (v) { return '$' + fmt(v, 1); } },
     { key: 'share', label: 'Share of exports', num: true, fmt: function (v) { return v.toFixed(1) + '%'; } }],
    JN.trade.partners);
  var products = barChart(JN.trade.products.map(function (p) {
    return { label: p.product, value: p.share, valueLabel: p.share.toFixed(1) + '%' };
  }), { max: 25, colors: ['#1d3557', '#1d3557', '#1d3557'] });
  return '<p class="kicker">Across borders</p><h1>Trade</h1>' +
    '<p class="lede">Japan exported a record ¥107.9 trillion of goods in 2024 — and still ran its fourth straight ' +
    'goods deficit, because imports of energy, computers and phones cost ¥112.4 trillion.</p>' +
    '<div class="grid two"><div class="card"><h3>Goods trade, 2024 (¥ trillion)</h3>' + flow +
    '<p>Exports ' + esc(JN.trade.exportGrowth) + ' on 2023; imports ' + esc(JN.trade.importGrowth) + '. ' +
    'Balance: <b>−¥5.3 trillion</b>.</p><p class="src">Source: Ministry of Finance, Trade Statistics of Japan, calendar 2024.</p></div>' +
    '<div class="card"><h3>…but the current account is in surplus</h3><p>Japan earned a record <b>¥29.3 trillion</b> current-account ' +
    'surplus in 2024 — the largest since comparable records began. The gap is primary income: <b>¥40.2 trillion</b> of ' +
    'returns on Japan’s vast overseas investments, which more than covers the goods deficit.</p>' +
    '<p class="src">Source: Ministry of Finance, balance of payments, 2024.</p></div></div>' +
    '<h2>Where Japan sells</h2>' + partners +
    '<p class="src">Source: ' + esc(JN.trade.partnersSrc) + '. Click a column heading to sort.</p>' +
    '<h2>What Japan sells</h2><div class="card">' + products +
    '<p class="src">Source: ' + esc(JN.trade.productsSrc) + '. The three groups together are 59.3% of goods exports.</p></div>';
}

function pageRegions() {
  var chips = ['All', 'Kanto', 'Kansai', 'Chubu', 'Kyushu', 'Hokkaido'].map(function (r) {
    return '<button type="button" class="chip" data-region="' + r + '" aria-pressed="' + (r === regionFilter) + '">' + r + '</button>';
  }).join('');
  var rows = JN.prefectures.filter(function (p) { return regionFilter === 'All' || p.region === regionFilter; });
  var table = dataTable('tbl-pref',
    [{ key: 'name', label: 'Prefecture' },
     { key: 'region', label: 'Region' },
     { key: 'pop', label: 'Population (million)', num: true, fmt: function (v) { return v.toFixed(2); } },
     { key: 'change', label: 'Change on 2023 (thousand)', num: true,
       fmt: function (v) { return v === null ? '—' : (v > 0 ? '+' : '') + v; } }],
    rows);
  var bars = barChart(JN.prefectures.map(function (p) {
    return { label: p.name, value: p.pop, valueLabel: p.pop.toFixed(2) + 'm' };
  }), { max: 15, colors: ['#1d3557'] });
  var regionCards = JN.regions.map(function (r) {
    return '<div class="card"><h3>' + esc(r.name) + '</h3><p><b>' + esc(r.prefectures) + '</b></p><p>' + esc(r.note) + '</p></div>';
  }).join('');
  return '<p class="kicker">47 prefectures</p><h1>Regions</h1>' +
    '<p class="lede">Japan is divided into 47 prefectures in eight regions. Four of them — Tokyo, Kanagawa, Saitama and ' +
    'Chiba — hold about 37 million people, 30% of the country. In 2024 the population fell in 45 prefectures; only Tokyo ' +
    'and Saitama grew.</p>' +
    '<div class="chart-box"><h3>Largest prefectures, 1 October 2024 (million people)</h3>' + bars +
    '<p class="src">Source: ' + esc(JN.prefectureSrc) + '</p></div>' +
    '<h2>Top ten prefectures</h2>' +
    '<div class="toolbar"><label>Filter by region:</label><div class="tabs" style="margin:0">' + chips + '</div></div>' +
    table +
    '<p class="src">Source: Statistics Bureau of Japan, Population Estimates, 1 October 2024. ' +
    'Change is in thousands of people. Click a column heading to sort; use the chips to filter by region.</p>' +
    '<h2>The eight regions</h2><div class="grid two">' + regionCards + '</div>';
}

function pageTables() {
  var rows = JN.years.map(function (y, i) {
    return {
      year: y,
      population: JN.series.population.values[i],
      gdpNominal: JN.series.gdpNominal.values[i],
      gdpGrowth: JN.series.gdpGrowth.values[i],
      cpi: JN.series.cpi.values[i],
      unemployment: JN.series.unemployment.values[i],
    };
  });
  var table = dataTable('tbl-all',
    [{ key: 'year', label: 'Year', num: true },
     { key: 'population', label: 'Population (m)', num: true, fmt: function (v) { return fmt(v, 1); } },
     { key: 'gdpNominal', label: 'GDP (US$ tn)', num: true, fmt: function (v) { return fmt(v, 2); } },
     { key: 'gdpGrowth', label: 'GDP growth (%)', num: true, fmt: function (v) { return fmt(v, 1); } },
     { key: 'cpi', label: 'CPI inflation (%)', num: true, fmt: function (v) { return fmt(v, 1); } },
     { key: 'unemployment', label: 'Unemployment (%)', num: true, fmt: function (v) { return fmt(v, 1); } }],
    rows);
  return '<p class="kicker">Download &amp; reuse</p><h1>Data tables</h1>' +
    '<p class="lede">Every annual series on this site in one place. Search to filter rows, click any column heading to sort, ' +
    'or download the whole table as a CSV file — the download is generated in your browser from the same figures shown here.</p>' +
    '<div class="toolbar"><label for="tableSearch">Search this table</label>' +
    '<input type="search" id="tableSearch" placeholder="e.g. 2020, 2.5, 124…" aria-label="Search the data table">' +
    '<button type="button" class="btn" id="csvBtn">Download CSV</button></div>' +
    table +
    '<p class="src">Sources: World Bank World Development Indicators (population, GDP, growth, inflation, unemployment); ' +
    'Statistics Bureau of Japan (Labour Force Survey). Reference years 2015–2024. Figures are rounded as published.</p>' +
    '<div class="note"><strong>Reuse:</strong> figures on this site are published statistics; cite the original publisher ' +
    '(not this atlas) when you quote them. See Methodology for the full source list.</div>';
}

function pageMethodology() {
  var srcRows = JN.sources.map(function (s) {
    return '<tr><td>' + esc(s.publisher) + '</td><td>' + esc(s.covers) + '</td><td>' + esc(s.vintage) + '</td></tr>';
  }).join('');
  return '<p class="kicker">How this atlas is built</p><h1>Methodology &amp; sources</h1>' +
    '<p class="lede">This atlas republishes official statistics with their publisher and reference year attached to every figure. ' +
    'It does not estimate, model or forecast anything itself.</p>' +
    '<h2>Sources</h2>' +
    '<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Publisher</th><th scope="col">Covers</th><th scope="col">Vintage</th></tr></thead>' +
    '<tbody>' + srcRows + '</tbody></table></div>' +
    '<h2>Rules this atlas follows</h2>' +
    '<ul><li><strong>One vintage at a time.</strong> GDP and population come from the World Bank series as published in 2026. ' +
    'Earlier vintages gave different dollar GDP for the same year (revisions and exchange-rate effects); mixing vintages would make the series jump.</li>' +
    '<li><strong>Point estimates vs series.</strong> The Statistics Bureau’s 1-October population estimate (123.8m) and the World Bank’s ' +
    'mid-year series (124.0m) differ slightly; both are shown with their basis, never blended.</li>' +
    '<li><strong>Rounded as published.</strong> Prefecture populations are shown to two decimals as published in units of 10,000 people.</li>' +
    '<li><strong>What is calculated is labelled.</strong> Population density (328 per km²) and the 59.3% product share are arithmetic on published figures; everything else is quoted.</li>' +
    '<li><strong>What was not verified is not shown.</strong> Two prefecture change figures and two product shares were dropped during checking ' +
    'because they could not be confirmed against a published source in time.</li></ul>' +
    '<h2>About this site</h2>' +
    '<p>Japan in Numbers is an independent, unofficial atlas built as a static website: it loads no data from the network, ' +
    'runs no analytics and sets no cookies. Its charts are drawn by hand-written SVG code from the figures on this page. ' +
    'It is not affiliated with the Statistics Bureau of Japan, the Cabinet Office, the Bank of Japan, the Ministry of Finance ' +
    'or any other publisher named here.</p>' +
    '<p class="src">Atlas compiled November 2026. Figures are as published by their sources before that date; later revisions by the publishers are not reflected.</p>';
}

/* ---------- router ---------- */

var pages = {
  '': pageOverview,
  'population': pagePopulation,
  'economy': pageEconomy,
  'labour': pageLabour,
  'prices': pagePrices,
  'trade': pageTrade,
  'regions': pageRegions,
  'tables': pageTables,
  'methodology': pageMethodology,
};

function route() {
  var hash = window.location.hash || '#/';
  var key = hash.replace(/^#\/?/, '').split('?')[0];
  var render = pages[key] || pages[''];
  app.innerHTML = render();
  navLinks.forEach(function (a) {
    a.classList.toggle('active', (a.getAttribute('data-route') || '') === (pages[key] ? key : ''));
  });
  window.scrollTo(0, 0);
}

function downloadCsv() {
  var head = 'Year,Population (million),GDP nominal (US$ trillion),GDP growth (%),CPI inflation (%),Unemployment (%)';
  var lines = JN.years.map(function (y, i) {
    return [y, JN.series.population.values[i], JN.series.gdpNominal.values[i],
      JN.series.gdpGrowth.values[i], JN.series.cpi.values[i], JN.series.unemployment.values[i]].join(',');
  });
  var blob = new Blob([head + '\n' + lines.join('\n') + '\n'], { type: 'text/csv' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'japan-in-numbers-2015-2024.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
}

document.addEventListener('click', function (ev) {
  var t = ev.target;
  var metricBtn = t.closest ? t.closest('[data-metric]') : null;
  if (metricBtn) {
    overviewMetric = metricBtn.getAttribute('data-metric');
    route();
    return;
  }
  var chip = t.closest ? t.closest('[data-region]') : null;
  if (chip) {
    regionFilter = chip.getAttribute('data-region');
    route();
    return;
  }
  var sortBtn = t.closest ? t.closest('th button[data-key]') : null;
  if (sortBtn) {
    sortTable(sortBtn.getAttribute('data-table'), sortBtn.getAttribute('data-key'));
    return;
  }
  if (t.id === 'csvBtn') downloadCsv();
});

document.addEventListener('input', function (ev) {
  if (ev.target.id !== 'tableSearch') return;
  var q = ev.target.value.trim().toLowerCase();
  var table = document.getElementById('tbl-all');
  if (!table) return;
  var shown = 0;
  Array.prototype.forEach.call(table.tBodies[0].rows, function (row) {
    var hit = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
    row.style.display = hit ? '' : 'none';
    if (hit) shown++;
  });
  var note = document.getElementById('searchEmpty');
  if (shown === 0) {
    if (!note) {
      note = document.createElement('p');
      note.id = 'searchEmpty';
      note.className = 'empty';
      note.textContent = 'No rows match that search.';
      table.parentNode.appendChild(note);
    }
  } else if (note) {
    note.remove();
  }
});

window.addEventListener('hashchange', route);
route();
