# CodeSpace — Laboratory Work 3

## Project Description
CodeSpace is an online IT courses catalog developed as a continuation of Laboratory Works 1 and 2.

The project contains four pages:
- **Home** — landing page and platform information.
- **Courses** — catalog of Python, Web Development and UI/UX Design courses.
- **Course Details** — detailed information about Python Basics.
- **Enrollment** — demonstration enrollment form with HTML validation.

## Technologies
- HTML5 and EJS templates
- SCSS/Sass
- BEM methodology
- CSS Grid and Flexbox
- Responsive Web Design
- Vite and Node.js

## SCSS Architecture (7–1)
The styles are organized in `src/styles/`:

- `abstracts/` — variables, functions and mixins
- `base/` — reset, typography and basic styles
- `components/` — buttons, cards and forms
- `layout/` — header, footer and grid
- `pages/` — page-specific styles
- `themes/` — themes
- `vendors/` — third-party style integration
- `main.scss` — main SCSS entry point

## Responsive Design
The website supports mobile, tablet and desktop layouts, with target widths of 360–390px, 768px and 1280px.

Responsive images use WebP, `picture` and `srcset`.

## Additional Features
The project includes reusable SCSS mixins and functions, utility classes, print styles and CSS animations.

## Running the Project

Install dependencies:

`npm install`

Generate HTML files:

`node scripts/build-pages.mjs`

Compile SCSS:

`npm exec sass -- src/styles/main.scss assets/main.css`

Run the local development server:

`npm run dev:vite`

## Notes
The enrollment form is a demonstration and does not save user data. The Course Details page currently demonstrates the Python Basics course.