import { ItemService } from '../services/ItemService.js';
import { errorMessage } from '../api/http.js';
const id = new URLSearchParams(location.search).get('id') || '1';
const service = new ItemService();
const article = document.querySelector('article[itemscope]');
async function init() {
  const status = document.createElement('p'); status.setAttribute('role', 'status');
  article.prepend(status);
  status.textContent = 'Loading course details…';
  try {
    const course = await service.one(id);
    article.querySelector('[itemprop="name"]').textContent = course.title;
    article.querySelector('[itemprop="description"]').textContent = course.description;
    const dd = article.querySelectorAll('dd');
    if (dd.length >= 3) { dd[0].textContent = course.duration; dd[1].textContent = course.level; dd[2].textContent = `$${course.price}`; }
    const image = article.querySelector('img[itemprop="image"]');
    const base = ['python','web','ux'].includes(course.imageKey) ? course.imageKey : 'python';
    image.src = `./assets/${base}.svg`; image.alt = `${course.title} illustration`;
    const sources = article.querySelectorAll('picture source');
    if (sources[0]) {sources[0].srcset = `./assets/${base}-400.webp 400w, ./assets/${base}-800.webp 800w`;}
    if (sources[1]) {sources[1].srcset = `./assets/${base}.svg`;}
    article.querySelector('figcaption').textContent = `${course.title} course`;
    const enroll = article.querySelector('a[href*="enrollment.html"]');
    enroll.href = `./enrollment.html?id=${course.id}`;
    status.remove();
  } catch (error) { status.textContent = errorMessage(error); }
}
init();
