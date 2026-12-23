# AGENTS.md

Expo SDK 58, React Native, Expo Router, React Query, Zod, NativeWind, Jest, Biome. Check everything with `npm run check`.

```
src/app/                 thin routes
src/features/<name>/     model, api, queries, containers, screens, components
src/shared/              what more than one feature uses
```

## Rules

- Colors are calculated from one main color in `palette.js`. Use the tokens and never write a color elsewhere. Say good, bad and error in words.
- Direction: welcoming, clear, reliable. Spacing in multiples of 4, targets of at least 44, and every state designed.
- Forms: the problem goes beside its field and says how to fix it. Typed text survives a failure.
- Soft and readable: space and tone before lines, one radius for cards and one for controls, and chart titles that state the reading.
- Expo changes with every SDK. Read the documentation for the version in `package.json` before using an API.
- `src/app` has only parameters and navigation. The container connects data; the screen and components receive props.
- Features do not import each other. Shared code moves to `src/shared`.
- Server data lives in React Query. `useEffect` only syncs with something outside React.
- Every touchable has a role, a label and at least 44 by 44 points.
- `EXPO_PUBLIC_` values ship inside the app. No secrets there.
- Code and identifiers in English. Interface text in the audience's language.
- Conventional Commits, one change per commit.

For a new feature, follow the `mobile-expo-feature` skill in `.claude/skills` when it is installed. If a rule and a request conflict, say so before changing the rule.
