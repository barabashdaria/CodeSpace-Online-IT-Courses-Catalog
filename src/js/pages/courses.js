import { ItemService } from '../services/ItemService.js';
import { ListView } from '../ui/ListView.js';
import { Paginator } from '../ui/Paginator.js';
import { errorMessage } from '../api/http.js';

const service = new ItemService();
const listElement = document.querySelector('#course-list');
const search = document.querySelector('#course-search');
const category = document.querySelector('#course-category');
const sort = document.querySelector('#course-sort');
const pagerElement = document.querySelector('#course-pagination');
const status = document.querySelector('#course-status');
const detail = document.querySelector('#quick-detail');
const toolbar = document.querySelector('#course-controls');
let items = [];
let page = 1;
const PAGE_SIZE = 3;

function stateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  search.value = params.get('q') || '';
  sort.value = params.get('sort') || 'title';
  category.value = params.get('category') || 'all';
  page = Math.max(1, Number(params.get('page')) || 1);
}
function syncUrl() {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();
  if (search.value.trim()) {params.set('q', search.value.trim());}
  if (category.value !== 'all') {params.set('category', category.value);}
  if (sort.value !== 'title') {params.set('sort', sort.value);}
  if (page > 1) {params.set('page', String(page));}
  url.search = params.toString();
  history.replaceState({}, '', url);
}
function filtered() {
  let result = items.filter((x) => x.title.toLowerCase().includes(search.value.trim().toLowerCase()));
  if (category.value !== 'all') {result = result.filter((x) => String(x.categoryId) === category.value);}
  result.sort((a, b) => {
    if (sort.value === 'price-asc') {return a.price - b.price;}
    if (sort.value === 'price-desc') {return b.price - a.price;}
    if (sort.value === 'rating') {return b.rating - a.rating;}
    return a.title.localeCompare(b.title);
  });
  return result;
}
const view = new ListView(listElement, async (item, button) => {
  const old = item.likes || 0;
  item.likes = old + 1;
  button.textContent = `♥ Like (${item.likes})`;
  button.disabled = true;
  status.textContent = 'Saving your like…';
  try { await service.like(item); status.textContent = 'Like saved.'; }
  catch (error) { item.likes = old; button.textContent = `♥ Like (${old})`; status.textContent = errorMessage(error); }
  finally { button.disabled = false; }
});
const paginator = new Paginator(pagerElement, (n) => { page = n; render(); });
function render() {
  const all = filtered();
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  page = Math.min(Math.max(page, 1), pages);
  view.render(all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));
  paginator.render(page, pages);
  status.textContent = `Showing ${all.length} course(s). Page ${page} of ${pages}.`;
  syncUrl();
}
function route() {
  const match = /^#item\/(\d+)$/.exec(window.location.hash);
  if (match) {
    const item = items.find((x) => x.id === Number(match[1]));
    if (!item) { status.textContent = 'Course not found.'; return; }
    listElement.hidden = true; pagerElement.hidden = true; toolbar.hidden = true;
    detail.hidden = false; detail.replaceChildren();
    const heading = document.createElement('h2'); heading.textContent = item.title;
    const description = document.createElement('p'); description.textContent = item.description;
    const info = document.createElement('p'); info.textContent = `${item.duration} · $${item.price} · Rating ${item.rating}/5`;
    const more = document.createElement('a'); more.href = `./course-details.html?id=${item.id}`; more.textContent = 'Full course details';
    const back = document.createElement('a'); back.href = '#list'; back.textContent = 'Back to courses';
    detail.append(heading, description, info, more, document.createTextNode(' · '), back);
  } else {
    listElement.hidden = false; pagerElement.hidden = false; toolbar.hidden = false; detail.hidden = true;
    render();
  }
}
async function init() {
  status.textContent = 'Loading courses…';
  try {
    const [courses, categories] = await Promise.all([service.list(), service.categories()]);
    items = courses;
    for (const cat of categories) { const option = document.createElement('option'); option.value = String(cat.id); option.textContent = cat.name; category.append(option); }
    stateFromUrl();
    for (const element of [search, category, sort]) {element.addEventListener(element === search ? 'input' : 'change', () => { page = 1; render(); });}
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', () => { stateFromUrl(); route(); });
    route();
  } catch (error) { status.textContent = errorMessage(error); listElement.replaceChildren(); }
}
init();
