# API em NestJS

_[English](README.en.md)_

NestJS 12, TypeScript, Zod, Vitest, dependency-cruiser, Biome.

## Rodar

```bash
npm install
npm run dev
```

## Verificar

```bash
npm run check
```

Roda formatação, tipos, fronteiras entre camadas e testes. É o mesmo comando do CI.

## Organização

```
src/<module>/domain/          entidades, casos de uso, portas, exceções
src/<module>/infrastructure/  HTTP e repositórios
src/<module>/<module>.module.ts  escolhe as implementações
src/shared/                   relógio, erro base, filtro e validação
```

O módulo de agenda é um exemplo. Use como modelo e apague quando a sua primeira funcionalidade estiver pronta.

## Antes de usar

**Os dados ficam em memória e somem quando a API reinicia.** Antes de usar de verdade, escreva a implementação do repositório para o seu banco, com a unicidade garantida por ele. A troca é feita em uma linha do módulo.

A API sobe na porta 3000; mude com `PORT=4000 npm run dev`. O arquivo `.env` não é carregado sozinho: use `node --env-file=.env dist/main.js` se quiser.

Antes de publicar: adicione autenticação, limite de requisições, CORS e paginação. O `Dockerfile` ainda não foi testado.
