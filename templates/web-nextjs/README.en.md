# Next.js website or web app

_[Português](README.md)_

Next.js 16, React 19, Tailwind CSS 4, Zod, Vitest, Biome.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev -- -p 3001
```

## Check

```bash
npm run check
```

Runs formatting, types, layer boundaries and tests. CI uses the same command.

## Structure

```
src/app/                 routes: load data and compose the page
src/features/<name>/     model, api, actions, components
src/shared/              HTTP client and shared interface
```

## What is on screen

- **Dashboard (Painel):** KPI cards with deltas, tabs, a weekly planner whose blocks move together with their dependents, a notice with Undo (or Ctrl+Z), a line chart with the previous week dashed, and a bar chart.
- **Bookings (Reservas):** form and list connected to the API.

The dashboard uses sample data from `sample.ts`, and changes made there are lost on reload. The watermark says so: remove it when you connect your data.

## Three colors, always

`night` (background), `ink` (text) and `accent` (action and emphasis) live in `src/app/globals.css`. Every other tone is a mix of the three. To rebrand, change only those values. The test `src/three-colors.test.ts` fails if someone adds a fourth color.

## Before using

The site expects an API at `API_URL`. Use the `backend-nestjs` or `backend-laravel` template. Without it, the bookings page shows a notice.

Before publishing: set `SITE_URL`, add authentication, and add a Content-Security-Policy that fits the services you use.
