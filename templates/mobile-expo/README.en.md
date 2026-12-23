# Expo app

_[Português](README.md)_

Expo SDK 58, React Native, Expo Router, React Query, Zod, NativeWind, Jest, Biome.

## Run

```bash
npm install
cp .env.example .env
npm start
```

## Check

```bash
npm run check
```

Runs formatting, types, layer boundaries and tests. CI uses the same command.

## Structure

```
src/app/                 thin routes
src/features/<name>/     model, api, queries, containers, screens, components
src/shared/              what more than one feature uses
```

The appointment module is a sample. Use it as a model and delete it when your first feature is ready.

## Before using

The app expects an API at `EXPO_PUBLIC_API_URL`. Use the `backend-nestjs` or `backend-laravel` template. In the Android emulator, your computer is `10.0.2.2`.

Before publishing: replace the icons in `assets/` and the `com.example.*` identifiers in `app.json`, and add authentication. The app has only a light theme.

Colors are calculated with the golden ratio from one main color, in `palette.js`. After changing it, run `npx expo start --clear` and adjust the icon background color in `app.json`.

Verified with tests, types, the Android bundle and the web version in a browser. Not tested on a device or emulator.
