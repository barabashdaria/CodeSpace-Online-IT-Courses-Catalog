import { ItemService } from '../services/ItemService.js';
import { errorMessage } from '../api/http.js';
const service = new ItemService();
const form = document.querySelector('form[aria-label="Course enrollment form"]');
const select = form.querySelector('#course');
const name = form.querySelector('#full-name');
const email = form.querySelector('#email');
const feedback = document.createElement('p'); feedback.setAttribute('role', 'status');
form.append(feedback);
form.action = '#';
form.method = 'post';
name.minLength = 2; name.maxLength = 80;
name.pattern = '[A-Za-zÀ-ÿА-Яа-яІіЇїЄєҐґ\\s\\x27-]{2,80}';
email.maxLength = 120;
const requestedId = Number(new URLSearchParams(location.search).get('id')) || 1;
let courses = [];
async function init() {
  try {
    courses = await service.list();
    select.replaceChildren();
    for (const course of courses) {
      const option = document.createElement('option'); option.value = String(course.id); option.textContent = course.title; select.append(option);
    }
    select.value = String(courses.some((c) => c.id === requestedId) ? requestedId : 1);
    updateAside();
    select.addEventListener('change', updateAside);
  } catch (error) { feedback.textContent = errorMessage(error); }
}
function updateAside() {
  const course = courses.find((x) => x.id === Number(select.value));
  if (!course) {return;}
  document.querySelector('#enrollment-heading').textContent = `Enroll in ${course.title}`;
  const aside = document.querySelector('aside[aria-labelledby="selected-course-heading"]');
  const paras = aside.querySelectorAll('p');
  if (paras.length >= 4) {
    paras[0].textContent = course.title;
    paras[1].textContent = course.description;
    paras[2].textContent = `${course.duration} · ${course.level}`;
    paras[3].replaceChildren();
    const bold = document.createElement('strong'); bold.textContent = `$${course.price}`; paras[3].append(bold);
  }
  const base = ['python','web','ux'].includes(course.imageKey) ? course.imageKey : 'python';
  const img = aside.querySelector('img'); img.src = `./assets/${base}.svg`; img.alt = `${course.title} illustration`;
  const src = aside.querySelectorAll('source');
  if (src[0]) {src[0].srcset = `./assets/${base}-400.webp 400w, ./assets/${base}-800.webp 800w`;}
  if (src[1]) {src[1].srcset = `./assets/${base}.svg`;}
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) {return;}
  const button = form.querySelector('button[type="submit"]'); button.disabled = true;
  feedback.textContent = 'Submitting enrollment…';
  try {
    const record = { courseId: Number(select.value), fullName: name.value.trim(), email: email.value.trim(), date: new Date().toISOString() };
    await service.enroll(record);
    localStorage.setItem('codespace-last-course-id', String(record.courseId));
    feedback.textContent = 'Enrollment saved successfully!';
    form.reset(); select.value = String(record.courseId); updateAside();
  } catch (error) { feedback.textContent = errorMessage(error); }
  finally { button.disabled = false; }
});
init();
