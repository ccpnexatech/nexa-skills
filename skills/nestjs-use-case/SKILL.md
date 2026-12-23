---
name: nestjs-use-case
description: "Add or change an API endpoint or business rule in a NestJS project that follows the backend-nestjs template: domain, use case, port, module wiring and tests. Use for \"novo endpoint\" or \"nova regra\" in TypeScript."
license: MIT
---

# Use case in NestJS

```
src/<module>/domain/entity          state and rules that are always true
src/<module>/domain/use-case        one class, one execute()
src/<module>/domain/repository      port (interface)
src/<module>/domain/exception       one class per broken rule
src/<module>/infrastructure/http    controller and zod body
src/<module>/infrastructure/repository
src/<module>/<module>.module.ts     the only place that chooses implementations
```

`domain` imports no framework, no Node API and no other module. `npm run architecture` enforces it.

## Steps

1. Failing unit test for the rule, with the in-memory repository.
2. Entity and use case. The use case receives ports and a `Clock` in the constructor.
3. One error per rule, extending `DomainError`, with a stable `code` and a `kind` that maps to the HTTP status.
4. Zod schema for the body, controller that only translates, and a factory in the module.
5. End-to-end test through `createApp`: success, invalid input and each refusal.

Constructor injection by type needs decorator metadata, which this setup does not emit. Use `@Inject(Token)` in controllers and `useFactory` in the module.

## Moving to a real database

The template keeps data in memory, so it is lost on restart. Before real use, write an implementation of the same port, enforce uniqueness in the database, translate the constraint violation into the domain error, and run the repository tests against the real engine. Then change one line in the module.

## Rules

- A use case does not call another. Between modules, define a port in the one that needs the data.
- Every returned promise is awaited or returned.
- Money in integer cents. Dates as instants, ISO 8601 with offset at the API.
- No `any`, no assertion to silence the compiler, no empty `catch`.

## Done

`npm run check` passes without disabled rules.
