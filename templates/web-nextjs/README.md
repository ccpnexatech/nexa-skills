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

- **Painel:** cartões de indicadores com variação, abas, planejamento semanal com blocos que se arrastam junto com os dependentes, aviso com Desfazer (ou Ctrl+Z), gráfico de linha com a semana anterior pontilhada e barras ordenadas. Os títulos dos gráficos são calculados dos dados.
- **Reservas:** formulário e lista ligados à API.

O Painel usa dados de exemplo de `sample.ts`, e as mudanças feitas nele somem ao recarregar. A marca d'água avisa isso: remova-a quando ligar os seus dados.

## Direção

Três palavras guiam as escolhas: **acolhedor, claro, confiável**. O gesto próprio é o fio curvo que liga um bloco ao que depende dele. Troque as palavras pelas da sua marca antes de mudar fontes, cantos ou cores.

## Cores

A paleta nasce de uma cor principal, em HSB, no topo de `src/app/globals.css`:

```css
--h: 170; /* matiz, de 0 a 360 */
--s: 0.6; /* saturação */
--b: 0.5; /* brilho */
```

O destaque, a variante clara e a escura são calculados pela proporção áurea, e os fundos são misturas delas com branco. Troque os três números e a tela inteira acompanha, nos temas claro e escuro. O teste `src/palette.test.ts` falha se o contraste ficar baixo ou se surgir uma cor fora da paleta.

## Antes de usar

O site espera uma API em `API_URL`. Use o modelo `backend-nestjs` ou `backend-laravel`. Sem ela, a página Reservas mostra um aviso.

Antes de publicar: defina `SITE_URL`, adicione autenticação e uma Content-Security-Policy que combine com os serviços que você usar.
