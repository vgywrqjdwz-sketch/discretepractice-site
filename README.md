# Discrete Practice

The website for discretepractice.org. Plain HTML, no build step.

- All content (works, daily email drawing sheets, timeline weeks) lives in `data.js`.
- Images go in `img/works/` (named by index number, e.g. `014-01.jpg`) and `img/sheets/` (named by date, e.g. `2026-12-17.jpg`).
- Served by GitHub Pages from the `main` branch.
- After editing `data.js`, `site.js` or `style.css`, bump the `?v=` number in every `.html` file so visitors get the new version straight away.
