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
src/system/              o que é este sistema: nome, cor, menu, telas e dados
src/design/              temas, ícones, idiomas e preset do Tailwind
src/features/<nome>/     model, api, actions, components
src/shared/              cliente HTTP e interface compartilhada
```

## Tipos de sistema

| Tipo       | Sistema    | Telas                                  |
| ---------- | ---------- | -------------------------------------- |
| `sales`    | Vendas     | painel, clientes, negociações, visitas |
| `clinic`   | Clínica    | painel, pacientes, consultas           |
| `store`    | Loja       | painel, produtos, pedidos              |
| `finance`  | Financeiro | painel, cobranças                      |
| `school`   | Escola     | painel, alunos, matrículas, visitas    |
| `projects` | Projetos   | painel, projetos, tarefas, semana      |

O projeto começa como `sales`. Para trocar, mude o arquivo importado em `src/system/index.ts`. Para criar o seu, copie um dos arquivos de `src/system/presets` e preencha: nome, cor, indicadores e só as telas que ele tem. O menu se monta sozinho.

Os dados são de exemplo, e as mudanças feitas neles somem ao recarregar. A única tela já ligada à API é a de agendamentos. Quando ligar as suas, retire o aviso "Dados de exemplo" do `layout.tsx`.

## Temas e idiomas

O botão de preferências troca o idioma (português, inglês ou espanhol), a cor (seis) e a aparência (clara, escura ou a do sistema). Na primeira visita, o site segue o navegador.

Tudo vem de `src/design`, igual ao do app. Os testes recusam cor solta, frase dentro de componente, animação que mexe no layout e contraste baixo.

## Passo a passo

Cada tela se explica na primeira visita, e o botão "?" abre a explicação de novo. Para criar ou mudar: marque o elemento com `data-tour`, liste o passo em `src/system/tours.ts` e escreva as duas frases nos três idiomas. Um teste avisa quando falta alguma parte. O que já foi visto fica em um cookie, até o seu sistema ter contas.

## Antes de usar

O site espera uma API em `API_URL`. Use o modelo `backend-nestjs` ou `backend-laravel`. Sem ela, a página de agendamentos mostra um aviso.

Antes de publicar: defina `SITE_URL`, troque o `icon.svg`, crie as páginas de privacidade e termos, adicione autenticação e uma Content-Security-Policy que combine com os serviços que você usar.
