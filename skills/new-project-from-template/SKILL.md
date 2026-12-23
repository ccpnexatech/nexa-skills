---
name: new-project-from-template
description: "Start a new mobile, web or API project from the templates in this repository, rename it, connect the parts and remove the sample. Use for \"cria um projeto novo\", \"novo app\" or \"nova API\"."
license: MIT
metadata:
  category: start
  templates: none
---

# New project from a template

| Need | Template |
|---|---|
| Android and iOS app | `mobile-expo` |
| Website or web app | `web-nextjs` |
| API in PHP | `backend-laravel` |
| API in TypeScript | `backend-nestjs` |

The app and web templates talk to either API: all four share the same sample contract, `GET` and `POST /api/v1/appointments`.

## Create

From a copy of the `nexa-skills` repository:

```bash
node scripts/new-project.mjs mobile-expo ../my-app
```

For the web and app templates, `--system` chooses the kind: `sales`, `clinic`, `store`, `finance`, `school` or `projects`. If none fits, start from the closest one and rewrite `src/system/presets/<kind>.ts`: name, color, metrics and only the screens the project has.

```bash
node scripts/new-project.mjs web-nextjs ../my-store --system store
```

It copies the template, sets the project name and installs the matching skills in `.claude/skills`. It refuses a folder that is not empty.

## First steps

1. Install and run the check before changing anything, so later failures are yours: `npm install && npm run check`, or `composer install && composer check`.
2. Copy `.env.example` to `.env` (`.env.local` in Next.js).
3. In the app, replace the name, `scheme`, `bundleIdentifier` and `package` in `app.json`. They are hard to change after publishing.
4. Build the first real feature beside the sample, following the skill for that stack.
5. Remove the sample `appointment` module when the first feature works, and the screens the system does not use.

## Decide early

The templates leave these open because the answer depends on the project: authentication, database hosting, error monitoring and license. The sample API has no authentication. Do not publish it as is.

## Example

Request: "a system for a pet shop, website and app, API in TypeScript".

```bash
node scripts/new-project.mjs web-nextjs ../petshop-web --system store
node scripts/new-project.mjs mobile-expo ../petshop-app --system store
node scripts/new-project.mjs backend-nestjs ../petshop-api
```

`store` is the closest kind. Then the name, the color and the sample records change in `src/system/presets/store.ts` of both, and the first real feature is written in the API.
