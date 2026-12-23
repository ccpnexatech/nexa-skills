# Laravel API

*[Português](README.md)*

Laravel 13, PHP 8.3 or newer, PHPUnit, Larastan level 8, Deptrac, Pint.

## Run

```bash
composer run setup
php artisan serve
```

## Check

```bash
composer check
```

Runs formatting, types, layer boundaries and tests. CI uses the same command.

## Structure

```
app/<Module>/Domain/          entities, use cases, contracts, exceptions
app/<Module>/Infrastructure/  HTTP, Eloquent, provider
app/Shared/                   clock and base exception
tests/{Unit,Integration,E2E}/
```

The appointment module is a sample. Use it as a model and delete it when your first feature is ready.

## Before using

It starts with SQLite, with nothing to install. For PostgreSQL, run `docker compose up -d` and switch the block shown in `.env`.

`composer.lock` is not in the template: the first install creates it. Commit it in your project.

Before publishing: add authentication, rate limits, CORS and pagination. PostgreSQL has not been tested yet; the tests run on SQLite.
