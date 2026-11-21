# CodeSpace — Laboratory work 2: HTML semantics

## What is included
- Four HTML documents: `index.html`, `courses.html`, `course-details.html`, `enrollment.html`.
- Four EJS templates in `templates/`, and repeated fragments in `templates/partials/`.
- Original vector demonstration images and 400w/800w WebP derivatives in `assets/` (replace with exports from your Figma in Lab 3).
- `scripts/build-pages.mjs` generates HTML from templates.

## Install into the lecturer's Vite starter
1. Obtain your GitHub Classroom repository based on `MarkovDmitriy/web-template-2025` and clone it.
2. Copy the **contents** of this folder into the **root** of that repository (merge; do not delete src/, api/ or configs).
3. Run `npm install` and `npm install --save-dev ejs` in the project root.
4. Run `node scripts/build-pages.mjs` after any EJS template change.
5. Run `npm run dev:vite` and browse `/`, `/courses.html`, `/course-details.html`, `/enrollment.html`.
6. The pages are intentionally **unstyled** for Lab 2. SCSS and responsive layout belong to Lab 3.
7. Run `npm run build:vite`, `npm run lint`, commit, push, and publish via GitHub Pages or another static host.

### Important note about the starter
The lecturer's starter already contains `src/`, `api/`, an `index.html`, JavaScript entry point and configuration. This package supplies **HTML pages as an overlay**. It intentionally replaces the starter's root `index.html`, but does not remove the remaining project files. If starter JavaScript tries to render another app, remove its reference from `index.html` for Lab 2; later labs can reintroduce it. If an existing Vite config has custom routing, check that all four root HTML files are included in the build.

### GitHub Pages
Vite builds may require multi-page input configuration and a repo-specific `base` in vite.config.js. Or publish the four root HTML files and the `assets/` folder directly from a static host. Always verify all three relative-link destinations on the deployed site.

### Scope
No CSS and no JavaScript behavior are included in Lab 2 by design. `GET` form submission reloads the enrollment page; it does not create a real enrollment. This is a deliberate non-functional form scaffold until Lab 4.

### Screenshots and testing
- Links: Home to Courses to Course Details to Enrollment, plus return to Home.
- Accessible markup: header/nav/main/section/article/aside/footer; labels attached via for/id; meaningful alt.
- `picture` WebP srcset (400w/800w) and SVG fallback, dimensions; `table` for course outline.
- EJS header, footer, card partials; `Course` schema.org microdata.

### Notes for DEVLOG.md
Document that Lab 2 implements HTML semantics from the CodeSpace Figma design and that CSS, JS and json-server behavior are scheduled for Labs 3 and 4. Disclose assistance in Prompts.md as required by the course starter.
