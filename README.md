# Pushbase website

Marketing site, docs, blog, changelog, auth and onboarding pages for [pushbase.io](https://pushbase.io).

## Structure

- `src/pages/` – page bodies (HTML). The `<!--title: …-->` comment at the top sets the page title.
- `src/build.py` – static site builder: wraps pages in the shared head, writes `chrome.js` (header, mega menus, footer, docs and auth chrome) and versions assets.
- `src/site.css`, `src/site.js` – styles and interactions.
- `src/sprite.svg`, `src/logo-inline.svg`, `src/static/` – favicons, fonts and `vercel.json` (copied into `dist/`).
- `dist/` – built output, deployed as-is.

## Build

```bash
python3 src/build.py
```

Writes the site to `dist/`. If `esbuild` is on your `PATH` (or set via `ESBUILD=/path/to/esbuild`), CSS and JS are minified.

## Deploy

Deployed to Vercel as a static site: output directory `dist`, no framework, `cleanUrls` on (see `dist/vercel.json`).
