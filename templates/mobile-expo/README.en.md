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
src/system/              what this system is: name, color, screens and data
src/design/              themes, icons, languages and Tailwind preset
src/features/<name>/     model, api, queries, containers, screens, components
src/shared/              what more than one feature uses
```

## Kinds of system

| Kind       | System   | Tabs                                |
| ---------- | -------- | ----------------------------------- |
| `sales`    | Sales    | home, customers, deals, visits      |
| `clinic`   | Clinic   | home, patients, appointments        |
| `store`    | Store    | home, products, orders              |
| `finance`  | Finance  | home, charges                       |
| `school`   | School   | home, students, enrollments, visits |
| `projects` | Projects | home, projects, tasks               |

The same data as the website, with screens made for a phone. The project starts as `sales`; change the file imported in `src/system/index.ts`, or create it with `--system`. The bottom bar shows only the screens the system has.

Only the agenda is connected to the API. The other screens use sample data, and changes made there are lost when the app closes.

## Gestures

- At home, what is waiting leaves by dragging: right finishes it, left leaves it for last.
- On the board, swiping a row changes its stage. Touching it shows every stage.
- Bottom sheets close by dragging.
- Every change can be undone, and each gesture has an equivalent button or touch.

## Before using

The app expects an API at `EXPO_PUBLIC_API_URL`. Use the `backend-nestjs` or `backend-laravel` template. In the Android emulator, your computer is `10.0.2.2`.

Before publishing: replace the icons in `assets/` and the `com.example.*` identifiers in `app.json`, and add authentication.

## Themes and languages

The preferences button, at home, changes the language (Portuguese, English or Spanish), the color (six) and the appearance. The first time, the app follows the phone. Everything comes from `src/design`, the same as on the website.

After changing something in `src/design`, run `npx expo start --clear`.

Verified with tests, types, the Android bundle and the web version in a browser. Not tested on a device or emulator.
