---
name: tailwindcss
description: "Write or review UI with Tailwind CSS 4, including theme tokens, responsive and state variants, component extraction, dark mode and v3 differences. Use when working on Tailwind classes or setup."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/tailwindcss
  category: build
  templates: web-nextjs
---

# Tailwind CSS

Check the installed version first. Version 4 is configured in CSS; version 3 uses `tailwind.config.js`. Follow the project's version and do not upgrade it as a side effect.

## Version 4 setup

```css
@import "tailwindcss";

@theme {
  --color-ink: #1c1b19;
  --color-accent: #2f5fc4;
  --font-display: "Fraunces", serif;
  --radius-card: 0.75rem;
}
```

Each token creates utilities (`bg-accent`, `font-display`, `rounded-card`) and a CSS variable. For class-based dark mode: `@custom-variant dark (&:where(.dark, .dark *));`.

## Rules

- Phone first: unprefixed classes are the base, `sm:` and `lg:` add to it.
- Tokens before arbitrary values. The same `[…]` value twice belongs in the theme.
- Repetition becomes a component, not `@apply`.
- Container queries (`@container`, `@md:`) for components that live in columns of different widths.
- Keep `focus-visible:` styles. Never remove an outline without a replacement.

## Class names must be complete in the source

Tailwind scans text, so `` `bg-${tone}` `` generates nothing. Map instead:

```ts
const toneClass = {
  success: 'bg-emerald-700 text-white',
  danger: 'bg-red-700 text-white',
} as const
```

For classes that only exist in data, use `@source inline("…")`.

## Conflicts

`class="p-2 p-4"` is decided by the stylesheet's order, not by the attribute's. When a component accepts `className`, merge with `tailwind-merge` or expose a variant prop.

## Common version 3 to 4 differences

| 3 | 4 |
|---|---|
| `@tailwind base` and the other directives | `@import "tailwindcss"` |
| `shadow-sm`, `rounded-sm`, `blur-sm` | `shadow-xs`, `rounded-xs`, `blur-xs` |
| `outline-none` | `outline-hidden` |
| `ring` is 3 px | `ring` is 1 px; use `ring-3` |
| Border defaults to gray | Border defaults to `currentColor` |
| `bg-opacity-50` | `bg-black/50` |
