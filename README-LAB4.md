# CodeSpace — Laboratory Work 4

## What was implemented

The original Home, Courses, Course Details and Enrollment pages from Labs 1–3 are preserved. Lab 4 adds local JSON API integration (`json-server` + Axios), native DOM manipulation, ES modules and classes (`ItemService`, `ListView`, `Paginator`).

- Courses: API loading, loading/error feedback, category filters, title search, price/rating sorting, 3-items-per-page pagination. Search/filter/sort/page synchronize with URL query parameters.
- Course details: load an individual course from the API via `course-details.html?id=NUMBER`.
- Hash routes on Courses: `#list` and `#item/NUMBER` provide a quick-preview panel without routing libraries.
- Enrollment form: native `required`, `minlength`, `maxlength`, `pattern`, `type=email`, and POST `/topic5/enrollments`; successful selections also persist as a small localStorage preference.
- Simple request cache: 30-second in-memory GET cache, invalidated on writes.
- Likes: optimistic UI update with `PATCH /topic5/courses/:id`, rollback and error feedback on failure.

## Files

- `api/db.json` — seeded CodeSpace API data (`t5_courses`, `t5_categories`, `t5_instructors`, `t5_enrollments`). Unrelated original starter datasets are retained.
- `src/js/api/http.js` — Axios HTTP client and in-memory cache.
- `src/js/services/ItemService.js` — API-backed class.
- `src/js/ui/ListView.js` — course card DOM view class.
- `src/js/ui/Paginator.js` — accessible pagination class.
- `src/js/pages/*.js` — page controllers.
- `src/styles/pages/_lab4.scss` — additional responsive UI styles.

## Running locally (required for working API)

In the project root in Windows PowerShell:

```powershell
npm.cmd install
node scripts/build-pages.mjs
npm.cmd exec sass -- src/styles/main.scss assets/main.css
npm.cmd run dev:vite
```

Open Vite's printed URL (normally `http://localhost:5173/courses.html`). The `dev:vite` npm script launches both Vite and json-server. Test the API at `http://localhost:5174/topic5/courses`.

## Functional tests

1. Courses: check API data loads and 9 cards exist across 3 pages.
2. Search `Python`, change category, sort by price/rating and navigate pages; inspect URL query params.
3. Click Quick preview, then Back to courses; check `#item/1` and `#list`.
4. Click View Course; check that details change for the selected course id.
5. Enrollment: submit empty form (validation), invalid email (validation), then a valid form; inspect `http://localhost:5174/topic5/enrollments` for new data.
6. Click Like and verify value changes on refresh. Disable backend and try Like to observe error/rollback.
7. Check desktop and mobile layouts.

## Deployment limitation

GitHub Pages is static hosting. It **does not start json-server**, and `http://localhost:5174` refers to the visitor's own computer. Therefore, a GitHub Pages URL is **not a functioning remote API demo**. To demonstrate full functionality remotely, deploy a separately hosted JSON API and change `baseURL` in `src/js/api/http.js`, then configure CORS appropriately. For course assessment, the local demo requires Vite + json-server running together.

## Note

This is an educational example. The local `json-server` is not hardened for production use and shouldn't collect real personal data. Test only with fictional names and email addresses.
