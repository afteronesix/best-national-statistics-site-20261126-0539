// NusaStat router — hash routes, no network, no framework.
// Routes: #/ overview, #/population, #/economy, #/regions, #/sources.
// The regions page keeps its filter state in memory so typing in the search
// box re-renders only that page.
import { viewOverview, afterOverview, viewPopulation, afterPopulation, viewEconomy, afterEconomy, viewRegions, afterRegions, viewSources } from './views.js';

const app = document.getElementById('app');
const regionState = { q: '', island: 'All', sort: 'pop', cmpA: 'West Java', cmpB: 'Jakarta' };

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/regions', 'Regions'],
  ['#/sources', 'Sources & method'],
];

function navHtml(active) {
  return NAV.map(([href, label]) => `<a href="${href}" ${href === active ? 'aria-current="page" class="active"' : ''}>${label}</a>`).join('');
}

function renderRegions() {
  app.innerHTML = viewRegions(regionState);
  afterRegions(regionState, (next) => {
    Object.assign(regionState, next);
    renderRegions();
  });
}

function render() {
  const hash = location.hash || '#/';
  const route = hash.replace(/^#/, '') || '/';
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const on = href === `#${route}` || (route === '/' && href === '#/');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (route === '/' || route === '') {
    app.innerHTML = viewOverview();
    afterOverview();
  } else if (route === '/population') {
    app.innerHTML = viewPopulation();
    afterPopulation();
  } else if (route === '/economy') {
    app.innerHTML = viewEconomy();
    afterEconomy();
  } else if (route === '/regions') {
    renderRegions();
  } else if (route === '/sources') {
    app.innerHTML = viewSources();
  } else {
    app.innerHTML = `<section class="page-head"><h1>Page not found</h1>
      <p class="lede">There is no page at “${route}”. NusaStat has five pages — pick one below.</p>
      <p><a class="btn primary" href="#/">Back to the overview →</a></p></section>`;
  }
  document.title = `NusaStat — Indonesia in Numbers${route === '/' ? '' : ' · ' + route.slice(1)}`;
}

document.getElementById('nav').innerHTML = navHtml('#/');
window.addEventListener('hashchange', render);
render();
