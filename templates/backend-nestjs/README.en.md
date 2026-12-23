# NestJS API

_[Português](README.md)_

NestJS 12, TypeScript, Zod, Vitest, dependency-cruiser, Biome.

## Run

```bash
npm install
npm run dev
```

## Check

```bash
npm run check
```

Runs formatting, types, layer boundaries and tests. CI uses the same command.

## Structure

```
src/<module>/domain/          entities, use cases, ports, exceptions
src/<module>/infrastructure/  HTTP and repositories
src/<module>/<module>.module.ts  chooses the implementations
src/shared/                   clock, base error, filter and validation
```

The appointment module is a sample. Use it as a model and delete it when your first feature is ready.

## Before using

**Data is kept in memory and disappears when the API restarts.** Before real use, write the repository implementation for your database, with uniqueness guaranteed by it. The switch is one line in the module.

The API runs on port 3000; change it with `PORT=4000 npm run dev`. The `.env` file is not loaded automatically: use `node --env-file=.env dist/main.js` if you want it.

Before publishing: add authentication, rate limits, CORS and pagination. The `Dockerfile` has not been tested yet.
