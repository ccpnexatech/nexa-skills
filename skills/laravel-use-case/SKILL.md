---
name: laravel-use-case
description: "Add or change an API endpoint or business rule in a Laravel project that follows the backend-laravel template: domain, use case, repository, route and tests. Use for \"novo endpoint\" or \"nova regra\" in PHP."
license: MIT
---

# Use case in Laravel

```
app/<Module>/Domain/Entity            state and rules that are always true
app/<Module>/Domain/UseCases/<Verb>   one class, one execute()
app/<Module>/Domain/Repository        interface
app/<Module>/Domain/Exception         one class per broken rule
app/<Module>/Infrastructure/Http      route, request, controller
app/<Module>/Infrastructure/Repository   Eloquent and in-memory versions
app/<Module>/Infrastructure/Models    Eloquent models
```

`Domain` does not know Laravel. `composer architecture` fails if it imports `Illuminate`.

## Steps

1. Write the rule as a failing unit test with the in-memory repository.
2. Entity and use case until it passes. Time comes from `Clock`, never from `now()`.
3. One exception per rule, extending `DomainException`, with a stable `errorCode()`. Clients depend on that code.
4. Repository interface in the domain, implementation in the infrastructure, bound in the module's service provider.
5. Migration. A uniqueness or balance rule needs a database constraint or lock too: a check in PHP loses to two simultaneous requests.
6. Form request for shape, controller to translate, and the module's route class.
7. Integration test for the repository and an E2E test for success, invalid input and each refusal.

## Rules

- Controllers have no business decisions. Use cases return domain objects, not JSON.
- A use case does not call another. Share a domain service, or an interface when the other module owns the data.
- Open a transaction around the whole operation, not inside each repository.
- Money in integer cents. Dates in UTC, and ISO 8601 with offset at the API.
- Validate authorization on the server for every endpoint.
- Never edit a migration that already ran elsewhere.

## Done

`composer check` passes. Do not add ignores or a baseline to make it pass.
