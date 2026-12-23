# AGENTS.md

Next.js 16, React 19, Tailwind CSS 4, Zod, Vitest, Biome. Check everything with `npm run check`.

```
src/app/                 routes: load data and compose the page
src/features/<name>/     model, api, actions, components
src/shared/              HTTP client and shared interface
```

## Rules

- Colors are calculated from one main color in `src/app/globals.css`. Use the tokens and never write a color elsewhere. Say good, bad and error in words.
- Direction: welcoming, clear, reliable. Spacing in multiples of 4, targets of at least 44, and every state designed.
- Forms: the problem goes beside its field and says how to fix it. Typed text survives a failure.
- Soft and readable: space and tone before lines, one radius for cards and one for controls, and chart titles that state the reading.
- Next.js changes between versions. Read the matching guide in `node_modules/next/dist/docs/` before using an API.
- Pages and server actions call `api.ts`. Components receive data and actions by props.
- Features do not import each other. Shared code moves to `src/shared`.
- A server action is a public endpoint: validate the input and check permission in it.
- `use client` only where state or browser APIs are needed. Secrets stay in files that import `server-only`.
- Forms work by keyboard, keep what was typed after an error and announce the result.
- Code and identifiers in English. Interface text in the audience's language.
- Conventional Commits, one change per commit.

For a new feature, follow the `nextjs-feature` skill in `.claude/skills` when it is installed. If a rule and a request conflict, say so before changing the rule.
