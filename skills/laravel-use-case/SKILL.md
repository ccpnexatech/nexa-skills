---
name: laravel-use-case
description: "Add or change an API endpoint or business rule in a Laravel project that follows the backend-laravel template: domain, use case, repository, route and tests. Use for \"novo endpoint\" or \"nova regra\" when the project has composer.json and a Domain folder per module."
license: MIT
metadata:
  category: build
  templates: backend-laravel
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

## Example

Request: "appointments start only on the hour or half hour". The rule is always true, so it belongs to the entity and not to the form request.

```php
// Domain/Exception/NotOnTheHalfHour.php
final class NotOnTheHalfHour extends DomainException
{
    public function __construct()
    {
        parent::__construct('Appointments start on the hour or half hour.');
    }

    public function errorCode(): string
    {
        return 'NOT_ON_THE_HALF_HOUR';
    }
}
```

```php
// Domain/Entity/Appointment.php, inside schedule()
if ($startsAt->getTimestamp() % 1800 !== 0) {
    throw new NotOnTheHalfHour;
}
```

```php
// tests/Unit/Appointment/ScheduleAppointmentTest.php, written first
public function test_it_rejects_a_start_outside_the_half_hour(): void
{
    $this->expectException(NotOnTheHalfHour::class);

    $this->schedule('2030-01-11T12:10:00Z');
}
```

The sample test that schedules at 12:00:01 now fails for a good reason: the rule changed, so its time becomes 12:30. Then `error.NOT_ON_THE_HALF_HOUR` goes in the three files of `lang/`, and an E2E test checks the 422.

## Done

`composer check` passes. Do not add ignores or a baseline to make it pass.
