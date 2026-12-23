---
name: nextjs-feature
description: "Add or change a page, form or data view in a Next.js App Router project that follows the web-nextjs template. Use for \"nova página\", server actions, forms and data loading in Next.js."
license: MIT
---

# Feature in Next.js

Next.js changes between versions. Check `package.json`, and read the matching guide in `node_modules/next/dist/docs/` when it exists.

## Where things go

```
src/app/                    routes: load data, compose, metadata
src/features/<name>/
  model.ts                  schemas, types, messages, pure rules
  api.ts                    server-only calls
  actions.ts                server actions
  components/               receive data and actions by props
src/shared/                 HTTP client and UI used by several features
```

Features do not import each other, and components do not call the API. `npm run architecture` enforces both.

## Steps

1. `model.ts` with the schema and tests for its rules.
2. `api.ts` returning a result, so expected refusals are values and not exceptions.
3. Page as a server component. Add `'use client'` only to the part that needs state or browser APIs.
4. Server action for writes: parse the input again, check permission, call the API, refresh what changed.
5. Component test for what the visitor does and reads.

## Rules

- A server action is a public endpoint. Hiding the button protects nothing.
- Secrets stay in files that import `server-only`. `NEXT_PUBLIC_` values reach the browser.
- Decide caching for each fetch, and write down why when it is not obvious.
- Dates: store instants, format in the visitor's timezone after hydration, and avoid server and client rendering different text.
- Forms work by keyboard, keep what was typed after an error, block double submission and announce the result.
- Each page has a title, one `h1`, and an error and empty state.
- Escape or avoid `dangerouslySetInnerHTML`. User text never goes into it.

## Look

Colors come from the golden palette in `globals.css`: use its tokens and never write a color elsewhere. Separate with space and tone before lines. Show good, bad and error in words, and title each chart with its reading.

For visual work use `professional-ui` and `no-ai-design-slop`, and `landing-page` for marketing pages.

## Done

`npm run check` passes, and the page was opened at 360 px and at desktop width with a clean console.
