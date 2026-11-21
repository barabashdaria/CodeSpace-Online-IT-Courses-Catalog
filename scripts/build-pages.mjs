import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import ejs from 'ejs';
const courses = [
  {title:'Python Basics',description:'Learn Python programming from scratch with practical projects.',duration:'8 weeks',price:'$49',image:'python.svg',alt:'Python file icon representing a programming course'},
  {title:'Web Development',description:'Learn HTML, CSS, and JavaScript to build modern and responsive websites.',duration:'12 weeks',price:'$79',image:'web.svg',alt:'Computer screen with code for Web Development'},
  {title:'UI/UX Design',description:'Learn to create beautiful digital experiences using modern design tools.',duration:'10 weeks',price:'$59',image:'ux.svg',alt:'UI and UX design illustration'}
];
const pages = [
  ['index','Home','Learn programming and modern IT skills at CodeSpace.'],
  ['courses','Courses','Explore Python, Web Development and UI/UX courses at CodeSpace.'],
  ['course-details','Course Details','Python Basics course details, duration, level and pricing.'],
  ['enrollment','Enrollment','Enroll in Python Basics at CodeSpace.']
];
for (const [page,title,description] of pages) {
  const rendered = await ejs.renderFile(fileURLToPath(new URL(`../templates/${page}.ejs`, import.meta.url)),{active:page==='index'?'home':page,title,description,year:new Date().getFullYear(),courses});
  await writeFile(fileURLToPath(new URL(`../${page}.html`,import.meta.url)),rendered,'utf8');
  console.log(`Created ${page}.html`);
}
