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

- **Dashboard (Painel):** KPI cards with deltas, tabs, a weekly planner whose blocks move together with their dependents, a notice with Undo (or Ctrl+Z), a line chart with the previous week dotted, and ordered bars. Chart titles are calculated from the data.
- **Bookings (Reservas):** form and list connected to the API.

The dashboard uses sample data from `sample.ts`, and changes made there are lost on reload. The watermark says so: remove it when you connect your data.

## Direction

Three words guide the choices: **welcoming, clear, reliable**. The signature is the curved thread that links a block to what depends on it. Replace the words with your brand's before changing fonts, corners or colors.

## Colors

The palette comes from one main color, in HSB, at the top of `src/app/globals.css`:

```css
--h: 170; /* hue, 0 to 360 */
--s: 0.6; /* saturation */
--b: 0.5; /* brightness */
```

The accent, light and dark variants are calculated with the golden ratio, and backgrounds are mixes of them with white. Change the three numbers and the whole screen follows, in the light and dark themes. The test `src/palette.test.ts` fails if contrast gets low or a color appears outside the palette.

## Before using

The site expects an API at `API_URL`. Use the `backend-nestjs` or `backend-laravel` template. Without it, the bookings page shows a notice.

Before publishing: set `SITE_URL`, add authentication, and add a Content-Security-Policy that fits the services you use.
