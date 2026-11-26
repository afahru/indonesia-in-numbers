// Hash router and the province table controls. Routes are #/, #/population,
// #/economy, #/employment and #/prices.

import { PROVINCES } from './data.js';
import { renderOverview, renderPopulation, renderEconomy, renderEmployment, renderPrices, drawRouteCharts } from './views.js';

const ROUTES = {
  '': renderOverview,
  'population': renderPopulation,
  'economy': renderEconomy,
  'employment': renderEmployment,
  'prices': renderPrices,
};

function render() {
  const route = location.hash.replace(/^#\/?/, '');
  const view = ROUTES[route] || renderOverview;
  document.getElementById('app').innerHTML = view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.setAttribute('aria-current', a.getAttribute('href') === '#/' + route ? 'page' : 'false');
  });
  drawRouteCharts(route);
  if (route === 'population') wireProvinceTable();
  window.scrollTo(0, 0);
}

// The province table's filter box and sort select, both live.
function wireProvinceTable() {
  const filter = document.getElementById('province-filter');
  const sort = document.getElementById('province-sort');
  const body = document.getElementById('province-rows');
  const total = PROVINCES.reduce((a, p) => a + p.population, 0);
  function rows(list) {
    return list.map((p) =>
      '<tr><td>' + p.name + '</td><td class="num">' + p.population.toFixed(2) + '</td><td class="num">' + (p.population / total * 100).toFixed(1) + '%</td><td class="num">' + p.density.toLocaleString('en-US') + '</td></tr>').join('');
  }
  function apply() {
    const q = filter.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
    if (sort.value === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    body.innerHTML = rows(list) || '<tr><td colspan="4">No province matches that filter.</td></tr>';
  }
  filter.addEventListener('input', apply);
  sort.addEventListener('change', apply);
}

window.addEventListener('hashchange', render);
render();
