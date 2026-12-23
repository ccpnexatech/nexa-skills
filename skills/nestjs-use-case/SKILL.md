---
name: nestjs-use-case
description: "Add or change an API endpoint or business rule in a NestJS project that follows the backend-nestjs template: domain, use case, port, module wiring and tests. Use for \"novo endpoint\" or \"nova regra\" when the project has nest-cli.json or @nestjs in package.json."
license: MIT
metadata:
  category: build
  templates: backend-nestjs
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

## Example

Request: "appointments start only on the hour or half hour". The rule is always true, so it belongs to the entity and not to the controller.

```ts
// domain/exception/not-on-the-half-hour.ts
export class NotOnTheHalfHour extends DomainError {
  override readonly code = 'NOT_ON_THE_HALF_HOUR'

  constructor() {
    super('Appointments start on the hour or half hour.')
  }
}
```

```ts
// domain/entity/appointment.ts, inside schedule()
const HALF_HOUR_MS = 30 * 60 * 1000
if (startsAt.getTime() % HALF_HOUR_MS !== 0) throw new NotOnTheHalfHour()
```

```ts
// domain/use-case/schedule-appointment.spec.ts, written first
it('rejects a start outside the half hour', async () => {
  await expect(schedule('2030-01-11T12:10:00Z')).rejects.toBeInstanceOf(NotOnTheHalfHour)
})
```

The sample test that schedules at 12:00:01 now fails for a good reason: the rule changed, so its time becomes 12:30. Then the sentence for `NOT_ON_THE_HALF_HOUR` goes in the three languages of `messages.ts`, and an end-to-end test checks the 422.

## Done

`npm run check` passes without disabled rules.
