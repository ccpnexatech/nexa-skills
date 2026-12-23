# API em Laravel

*[English](README.en.md)*

Laravel 13, PHP 8.3 ou mais novo, PHPUnit, Larastan nível 8, Deptrac, Pint.

## Rodar

```bash
composer run setup
php artisan serve
```

## Verificar

```bash
composer check
```

Roda formatação, tipos, fronteiras entre camadas e testes. É o mesmo comando do CI.

## Organização

```
app/<Module>/Domain/          entidades, casos de uso, contratos, exceções
app/<Module>/Infrastructure/  HTTP, Eloquent, provider
app/Shared/                   relógio e exceção base
tests/{Unit,Integration,E2E}/
```

O módulo de agenda é um exemplo. Use como modelo e apague quando a sua primeira funcionalidade estiver pronta.

## Antes de usar

Começa com SQLite, sem instalar nada. Para PostgreSQL, rode `docker compose up -d` e troque o bloco indicado no `.env`.

O `composer.lock` não vem no modelo: ele é criado na primeira instalação. Faça commit dele no seu projeto.

Antes de publicar: adicione autenticação, limite de requisições, CORS e paginação. O PostgreSQL ainda não foi testado; os testes rodam em SQLite.
