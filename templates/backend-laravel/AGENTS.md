# AGENTS.md

Laravel 13, PHP 8.3 or newer, PHPUnit, Larastan level 8, Deptrac, Pint. Check everything with `composer check`.

```
app/<Module>/Domain/          entities, use cases, contracts, exceptions
app/<Module>/Infrastructure/  HTTP, Eloquent, provider
app/Shared/                   clock and base exception
tests/{Unit,Integration,E2E}/
```

## Rules

- `Domain` imports only `Domain` and `Shared/Domain`. No `Illuminate` there.
- One use case per class with `execute()`. A use case does not call another.
- Controllers translate HTTP. They make no business decision.
- Time comes from `Clock`. Broken rules throw a `DomainException` with a stable code.
- Uniqueness and balances need a database constraint or lock, not only a check in PHP.
- Routes go in the module's route class, registered in `routes/api.php`.
- No baseline, ignore or skipped test to make the check pass.
- Every error leaves as `{ error: { code, message } }`. The code never changes; the message follows `Accept-Language` and its sentence is in `lang/`, in the three languages.
- Code and identifiers in English.
- Conventional Commits, one change per commit.

For a new feature, follow the `laravel-use-case` skill in `.claude/skills` when it is installed. If a rule and a request conflict, say so before changing the rule.
