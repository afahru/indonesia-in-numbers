// One render function per route. Each returns the section's HTML; main.js
// inserts it and draws the canvases it contains.

import { INDICATORS, POPULATION_SERIES, GDP_GROWTH, GDP_TABLE, PROVINCES, UNEMPLOYMENT, EMPLOYMENT, INFLATION } from './data.js';
import { drawBarChart, drawLineChart } from './charts.js';

function statCards(items) {
  return '<div class="cards">' + items.map((i) =>
    '<div class="card"><div class="card-label">' + i.label + '</div><div class="card-value">' + i.value + '</div><div class="card-note">' + i.note + '</div></div>').join('') + '</div>';
}

function section(title, body) {
  return '<section><h2>' + title + '</h2>' + body + '</section>';
}

export function renderOverview() {
  return '<h1>Indonesia in Numbers</h1>'
    + '<p class="lede">Key statistics for Indonesia, from the national statistics office. Population, economy, jobs and prices, on one page.</p>'
    + statCards(INDICATORS)
    + '<div class="charts">'
    + section('Population, 2021–2025', '<canvas id="chart-population" class="chart" height="190"></canvas><p class="caption">Million people, mid-year projection.</p>')
    + section('GDP growth, 2020–2025', '<canvas id="chart-gdp" class="chart" height="190"></canvas><p class="caption">Percent change year on year.</p>')
    + '</div>'
    + '<div class="links">'
    + '<a class="link-card" href="#/population"><strong>Population</strong><span>38 provinces, largest first</span></a>'
    + '<a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, growth and per capita</span></a>'
    + '<a class="link-card" href="#/employment"><strong>Employment</strong><span>Jobs, wages and unemployment</span></a>'
    + '<a class="link-card" href="#/prices"><strong>Prices</strong><span>Inflation, year by year</span></a>'
    + '</div>';
}

function provinceRows(list) {
  const total = PROVINCES.reduce((a, p) => a + p.population, 0);
  return list.map((p) =>
    '<tr><td>' + p.name + '</td><td class="num">' + p.population.toFixed(2) + '</td><td class="num">' + (p.population / total * 100).toFixed(1) + '%</td><td class="num">' + p.density.toLocaleString('en-US') + '</td></tr>').join('');
}

export function renderPopulation() {
  return '<h1>Population</h1>'
    + '<p class="lede">284.4 million people at mid-2025. Java holds 55.6% of them; West Java alone has more people than most countries.</p>'
    + section('Largest provinces, mid-2025', '<canvas id="chart-provinces" class="chart tall" height="320"></canvas><p class="caption">Million people.</p>')
    + section('All provinces in this table',
      '<div class="controls"><label>Filter <input id="province-filter" type="search" placeholder="Type a province name"></label>'
      + '<label>Sort <select id="province-sort"><option value="pop">Largest first</option><option value="name">Name A–Z</option></select></label></div>'
      + '<table><thead><tr><th>Province</th><th class="num">Population (million)</th><th class="num">Share of top 10</th><th class="num">Density /km²</th></tr></thead>'
      + '<tbody id="province-rows">' + provinceRows(PROVINCES) + '</tbody></table>'
      + '<p class="caption">Figures are mid-2025. Share is of the ten provinces listed, which together hold 204.98 million people.</p>');
}

export function renderEconomy() {
  const rows = GDP_TABLE.map((r) =>
    '<tr><td>' + r.year + '</td><td class="num">' + r.nominal.toLocaleString('en-US') + '</td><td class="num">' + r.perCapita.toLocaleString('en-US') + '</td><td class="num">' + r.growth.toFixed(2) + '%</td></tr>').join('');
  return '<h1>Economy</h1>'
    + '<p class="lede">GDP reached IDR 22,139 trillion in 2024 and grew 5.03%. Growth has stayed near 5% since the 2020 contraction.</p>'
    + section('GDP growth, 2020–2025', '<canvas id="chart-gdp" class="chart" height="240"></canvas><p class="caption">Percent change year on year.</p>')
    + section('GDP by year',
      '<table><thead><tr><th>Year</th><th class="num">GDP (IDR trillion)</th><th class="num">GDP per capita (USD)</th><th class="num">Growth</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<p class="caption">Nominal GDP at current prices; growth at constant 2010 prices.</p>');
}

export function renderEmployment() {
  const rows = UNEMPLOYMENT.map((r) =>
    '<tr><td>' + r.year + '</td><td class="num">' + r.value.toFixed(2) + '%</td></tr>').join('');
  return '<h1>Employment</h1>'
    + '<p class="lede">The labour force is 153.05 million. Unemployment fell to 4.76% in February 2025, the lowest in this series.</p>'
    + statCards(EMPLOYMENT)
    + section('Unemployment rate, 2021–2025', '<canvas id="chart-unemployment" class="chart" height="240"></canvas><p class="caption">Open unemployment rate, percent.</p>')
    + section('Unemployment by year',
      '<table><thead><tr><th>Year</th><th class="num">Unemployment rate</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<p class="caption">August survey each year, except 2025 which is February.</p>');
}

export function renderPrices() {
  const rows = INFLATION.map((r) =>
    '<tr><td>' + r.year + '</td><td class="num">' + r.value.toFixed(2) + '%</td></tr>').join('');
  return '<h1>Prices</h1>'
    + '<p class="lede">Consumer inflation was 2.92% in 2025, inside the target range after the 2022 peak of 5.51%.</p>'
    + section('Inflation, 2020–2025', '<canvas id="chart-inflation" class="chart" height="240"></canvas><p class="caption">Consumer price inflation, annual percent.</p>')
    + section('Inflation by year',
      '<table><thead><tr><th>Year</th><th class="num">Inflation</th></tr></thead><tbody>' + rows + '</tbody></table>'
      + '<p class="caption">Annual average consumer price inflation.</p>');
}

// Draw every canvas the current route rendered.
export function drawRouteCharts(route) {
  const byId = (id) => document.getElementById(id);
  const pop = byId('chart-population');
  const gdp = byId('chart-gdp');
  const bar = byId('chart-provinces');
  const u = byId('chart-unemployment');
  const inf = byId('chart-inflation');
  if (pop) drawLineChart(pop, POPULATION_SERIES, 'M');
  if (gdp) drawLineChart(gdp, GDP_GROWTH, '%');
  if (bar) drawBarChart(bar, PROVINCES.map((p) => ({ label: p.name, value: p.population })), 'M');
  if (u) drawLineChart(u, UNEMPLOYMENT, '%');
  if (inf) drawLineChart(inf, INFLATION, '%');
}
