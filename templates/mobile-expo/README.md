# App Expo

_[English](README.en.md)_

Expo SDK 58, React Native, Expo Router, React Query, Zod, NativeWind, Jest, Biome.

## Rodar

```bash
npm install
cp .env.example .env
npm start
```

## Verificar

```bash
npm run check
```

Roda formatação, tipos, fronteiras entre camadas e testes. É o mesmo comando do CI.

## Organização

```
src/app/                 rotas finas
src/system/              o que é este sistema: nome, cor, telas e dados
src/design/              temas, ícones, idiomas e preset do Tailwind
src/features/<nome>/     model, api, queries, containers, screens, components
src/shared/              o que mais de uma feature usa
```

## Tipos de sistema

| Tipo       | Sistema    | Abas                                   |
| ---------- | ---------- | -------------------------------------- |
| `sales`    | Vendas     | início, clientes, negociações, visitas |
| `clinic`   | Clínica    | início, pacientes, consultas           |
| `store`    | Loja       | início, produtos, pedidos              |
| `finance`  | Financeiro | início, cobranças                      |
| `school`   | Escola     | início, alunos, matrículas, visitas    |
| `projects` | Projetos   | início, projetos, tarefas              |

Os mesmos dados do site, com telas próprias de celular. O projeto começa como `sales`; troque o arquivo importado em `src/system/index.ts`, ou crie com `--system`. A barra de baixo mostra só as telas que o sistema tem.

Só a agenda está ligada à API. As outras telas usam dados de exemplo, e as mudanças feitas nelas somem ao fechar o app.

## Gestos

- No início, a pendência sai arrastando: para a direita conclui, para a esquerda deixa por último.
- No quadro, deslizar a linha muda de etapa. Tocar nela mostra todas as etapas.
- Os painéis de baixo fecham arrastando.
- Toda mudança pode ser desfeita, e cada gesto tem um botão ou toque equivalente.

## Antes de usar

O app espera uma API em `EXPO_PUBLIC_API_URL`. Use o modelo `backend-nestjs` ou `backend-laravel`. No emulador Android, o endereço do seu computador é `10.0.2.2`.

Antes de publicar: troque os ícones de `assets/`, os identificadores `com.example.*` em `app.json` e adicione autenticação.

## Temas e idiomas

O botão de preferências, no início, troca o idioma (português, inglês ou espanhol), a cor (seis) e a aparência. Na primeira vez, o app segue o telefone. Tudo vem de `src/design`, igual ao do site.

Depois de mudar algo em `src/design`, rode `npx expo start --clear`.

Verificado com testes, tipos, pacote Android e versão web no navegador. Não foi testado em aparelho nem emulador.
