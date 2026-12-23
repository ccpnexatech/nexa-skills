# Site ou aplicação web em Next.js

_[English](README.en.md)_

Next.js 16, React 19, Tailwind CSS 4, Zod, Vitest, Biome.

## Rodar

```bash
npm install
cp .env.example .env.local
npm run dev -- -p 3001
```

## Verificar

```bash
npm run check
```

Roda formatação, tipos, fronteiras entre camadas e testes. É o mesmo comando do CI.

## Organização

```
src/app/                 rotas: carregam dados e compõem a página
src/features/<nome>/     model, api, actions, components
src/shared/              cliente HTTP e interface compartilhada
```

## O que vem na tela

- **Painel:** cartões de indicadores com variação, abas, planejamento semanal com blocos que se arrastam junto com os dependentes, aviso com Desfazer (ou Ctrl+Z), gráfico de linha com a semana anterior tracejada e gráfico de barras.
- **Reservas:** formulário e lista ligados à API.

O Painel usa dados de exemplo de `sample.ts`, e as mudanças feitas nele somem ao recarregar. A marca d'água avisa isso: remova-a quando ligar os seus dados.

## Três cores, sempre

`night` (fundo), `ink` (texto) e `accent` (ação e destaque) ficam em `src/app/globals.css`. Os outros tons são misturas das três. Para mudar a marca, troque só esses valores. O teste `src/three-colors.test.ts` falha se alguém criar uma quarta cor.

## Antes de usar

O site espera uma API em `API_URL`. Use o modelo `backend-nestjs` ou `backend-laravel`. Sem ela, a página Reservas mostra um aviso.

Antes de publicar: defina `SITE_URL`, adicione autenticação e uma Content-Security-Policy que combine com os serviços que você usar.
