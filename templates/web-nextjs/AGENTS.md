# AGENTS.md

Next.js 16, React 19, Tailwind CSS 4, Zod, Vitest, Biome. Check everything with `npm run check`.

```
src/app/                 routes: load data and compose the page
src/system/              what this system is: name, color, menu, screens and sample data
src/design/              themes, icons, languages and Tailwind preset
src/features/<name>/     model, api, actions, components
src/shared/              HTTP client and shared interface
```

## Rules

- Colors, icons, type, motion and sentences come from `src/design`. Tailwind has only those colors, and `src/palette.test.ts` refuses a loose color, a sentence inside a component or an animation that moves the layout.
- Before creating a component, look in `src/shared/ui`. One filled button per section. State is an icon and a word, never color alone.
- Every sentence exists in Portuguese, English and Spanish, and is used with `t('key')`.
- Direction: welcoming, clear, reliable. Spacing in multiples of 4, targets of at least 44, and every state designed.
- Forms: the problem goes beside its field and says how to fix it. Typed text survives a failure.
- Soft and readable: space and tone before lines, one radius for cards and one for controls, and chart titles that state the reading.
- Next.js changes between versions. Read the matching guide in `node_modules/next/dist/docs/` before using an API.
- Pages and server actions call `api.ts`. Components receive data and actions by props.
- Features do not import each other. Shared code moves to `src/shared`.
- A server action is a public endpoint: validate the input and check permission in it.
- `use client` only where state or browser APIs are needed. Secrets stay in files that import `server-only`.
- Forms work by keyboard, keep what was typed after an error and announce the result.
- Code and identifiers in English.
- Conventional Commits, one change per commit.

For a new feature, follow the `nextjs-feature` and `shared-components` skills in `.claude/skills` when they are installed. If a rule and a request conflict, say so before changing the rule.
