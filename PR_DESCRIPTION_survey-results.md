# Replace Strategic Provocations with Survey results

## What
- Adds the autumn 2026 survey results page as a standalone bilingual (EN/FI) page at `/FoSW/survey/` (`public/survey/index.html`). Its two links back to the project site now point to `../` in the same tab, so the preview copy links back to the preview.
- Replaces the "Strategic Provocations" carousel placeholder on the home page with a **Survey results** section: headline, short intro, four key figures and a "Read the full results" link.
- Removes the now-unused What-If carousel components, slide data and autoplay hook.
- `scripts/prerender.mjs`: adds `/survey/` to the generated sitemap, and marks the preview copy of the survey page `noindex, nofollow` (the `previewNoindex` Vite plugin only sees `index.html`).
- `vite.config.ts`: a dev-only plugin serves the survey page at `/FoSW/survey/` under `npm run dev`. Vite does not resolve directory indexes under `public/`, so the link fell back to the home page. Production was not affected.

## Verification
- `npm run lint`, `npm run build`, `npm run build:preview`, `npm test` (296 pass).
