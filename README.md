# Monther Nabulsi: Portfolio

A single-page, static portfolio site: home, about, skills, projects, experience and contact. Responsive from phone to desktop, with dark and light themes and English and Turkish versions.

## Stack
- Angular (standalone components, signals, strict TypeScript)
- Tailwind CSS
- Self-hosted fonts via `@fontsource`, inline SVG icons
- No backend: content lives in typed data files (`src/app/data`) and i18n dictionaries (`src/app/i18n`)

## Run
```bash
npm ci
npm start
```
Then open http://localhost:4200.

## Build
```bash
npm run build
```
The production output is written to `dist/portfolio/browser`.
