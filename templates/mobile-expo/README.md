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
src/design/              temas, ícones, idiomas e preset do Tailwind
src/features/<nome>/     model, api, queries, containers, screens, components
src/shared/              o que mais de uma feature usa
```

O módulo de agenda é um exemplo. Use como modelo e apague quando a sua primeira funcionalidade estiver pronta.

## Antes de usar

O app espera uma API em `EXPO_PUBLIC_API_URL`. Use o modelo `backend-nestjs` ou `backend-laravel`. No emulador Android, o endereço do seu computador é `10.0.2.2`.

Antes de publicar: troque os ícones de `assets/`, os identificadores `com.example.*` em `app.json` e adicione autenticação.

## Temas e idiomas

A aba Preferências troca o idioma (português, inglês ou espanhol), a cor (seis) e a aparência. Na primeira vez, o app segue o telefone. Tudo vem de `src/design`, igual ao do site.

Depois de mudar algo em `src/design`, rode `npx expo start --clear`.

Verificado com testes, tipos, pacote Android e versão web no navegador. Não foi testado em aparelho nem emulador.
