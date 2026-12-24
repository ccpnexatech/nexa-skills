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
src/system/              what this system is: name, color, menu, screens and data
src/design/              themes, icons, languages and Tailwind preset
src/features/<name>/     model, api, actions, components
src/shared/              HTTP client and shared interface
```

## Kinds of system

| Kind       | System   | Screens                                  |
| ---------- | -------- | ---------------------------------------- |
| `sales`    | Sales    | dashboard, customers, deals, visits      |
| `clinic`   | Clinic   | dashboard, patients, appointments        |
| `store`    | Store    | dashboard, products, orders              |
| `finance`  | Finance  | dashboard, charges                       |
| `school`   | School   | dashboard, students, enrollments, visits |
| `projects` | Projects | dashboard, projects, tasks, week         |

The project starts as `sales`. To change it, edit the file imported in `src/system/index.ts`. To create yours, copy one of the files in `src/system/presets` and fill in the name, the color, the metrics and only the screens it has. The menu builds itself.

The data is a sample, and changes to it are lost on reload. Bookings is the only screen already connected to the API. When you connect yours, remove the "Sample data" note from `layout.tsx`.

## Themes and languages

The preferences button changes the language (Portuguese, English or Spanish), the color (six) and the appearance (light, dark or the system's). On the first visit the site follows the browser.

Everything comes from `src/design`, the same as in the app. The tests refuse a loose color, a sentence inside a component, an animation that moves the layout and low contrast.

## Step by step

Each screen explains itself on the first visit, and the "?" button opens the explanation again. To create or change one: mark the element with `data-tour`, list the step in `src/system/tours.ts` and write the two sentences in the three languages. A test warns when a part is missing. What was seen is kept in a cookie, until your system has accounts.

## Before using

The site expects an API at `API_URL`. Use the `backend-nestjs` or `backend-laravel` template. Without it, the bookings page shows a notice.

Before publishing: set `SITE_URL`, replace `icon.svg`, create the privacy and terms pages, add authentication, and add a Content-Security-Policy that fits the services you use.
