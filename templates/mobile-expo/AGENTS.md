# AGENTS.md

Expo SDK 58, React Native, Expo Router, React Query, Zod, NativeWind, Jest, Biome. Check everything with `npm run check`.

```
src/app/                 thin routes
src/system/              what this system is: name, color, screens and sample data
src/design/              themes, icons, languages and Tailwind preset
src/features/<name>/     model, api, queries, containers, screens, components
src/shared/              what more than one feature uses
```

## Rules

- Colors, icons, type, motion and sentences come from `src/design`. Tailwind has only those colors, and `src/palette.test.ts` refuses a loose color, a sentence inside a component or an animation that moves the layout.
- Before creating a component, look in `src/shared/ui`. One filled button per section. State is an icon and a word, never color alone.
- This is an app, not a narrow website: `LargeTitleList`, `BottomSheet`, `SwipeRow`, rows from edge to edge, the main action at the bottom. No bordered cards, no typed dates. Every gesture has an equivalent touch.
- Every sentence exists in Portuguese, English and Spanish, and is used with `t('key')`.
- Direction: welcoming, clear, reliable. Spacing in multiples of 4, targets of at least 44, and every state designed.
- Forms: the problem goes beside its field and says how to fix it. Typed text survives a failure.
- Soft and readable: space and tone before lines, one radius for cards and one for controls, and chart titles that state the reading.
- Expo changes with every SDK. Read the documentation for the version in `package.json` before using an API.
- `src/app` has only parameters and navigation. The container connects data; the screen and components receive props.
- Features do not import each other. Shared code moves to `src/shared`.
- Server data lives in React Query. `useEffect` only syncs with something outside React.
- Every touchable has a role, a label and at least 44 by 44 points.
- `EXPO_PUBLIC_` values ship inside the app. No secrets there.
- Code and identifiers in English.
- Conventional Commits, one change per commit.

For a new feature, follow the `mobile-expo-feature` and `shared-components` skills in `.claude/skills` when they are installed. If a rule and a request conflict, say so before changing the rule.
