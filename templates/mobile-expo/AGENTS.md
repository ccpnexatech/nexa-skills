# AGENTS.md

Expo SDK 58, React Native, Expo Router, React Query, Zod, NativeWind, Jest, Biome. Check everything with `npm run check`.

```
src/app/                 thin routes
src/features/<name>/     model, api, queries, containers, screens, components
src/shared/              what more than one feature uses
```

## Rules

- Three colors, always: `night`, `ink`, `accent`. Softer tones are mixes of them. State good, bad and error with words and icons, never with a new color.
- Expo changes with every SDK. Read the documentation for the version in `package.json` before using an API.
- `src/app` has only parameters and navigation. The container connects data; the screen and components receive props.
- Features do not import each other. Shared code moves to `src/shared`.
- Server data lives in React Query. `useEffect` only syncs with something outside React.
- Every touchable has a role, a label and at least 44 by 44 points.
- `EXPO_PUBLIC_` values ship inside the app. No secrets there.
- Code and identifiers in English. Interface text in the audience's language.
- Conventional Commits, one change per commit.

For a new feature, follow the `mobile-expo-feature` skill in `.claude/skills` when it is installed. If a rule and a request conflict, say so before changing the rule.
