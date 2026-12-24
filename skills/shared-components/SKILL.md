---
name: shared-components
description: "Use the shared components, themes, languages and motion of the web-nextjs and mobile-expo templates. Use to pick or create a component, translate a screen, add a theme or animate in those projects (\"qual componente eu uso\", \"traduzir\", \"novo tema\"). For a new screen with its route and data, start with nextjs-feature or mobile-expo-feature."
license: MIT
metadata:
  category: build
  templates: web-nextjs mobile-expo
---

# Shared components

The website and the app share one design base in `src/design`: themes, icons, sentences and a Tailwind preset. A screen made from it is already right in six colors, two modes and three languages.

## Before creating anything

1. Look in `src/shared/ui`. `Button`, `Field`, `EmptyState`, `ProblemNotice` and `Icon` exist on both sides with the same names.
2. If two of them together solve it, use them.
3. A new shared component needs a second screen that asks for it. Until then it lives in the feature.

## Rules, and what enforces them

| Rule | Enforced by |
|---|---|
| Color only through tokens: `bg-action`, `text-muted`, `border-line` | Tailwind has no other color, and `palette.test.ts` finds literals |
| Every sentence through `t('key')`, in the three files of `locales/` | `palette.test.ts` and the test of the keys |
| Layout is never animated: no `transition-all`, size or position | `palette.test.ts` |
| Durations are `duration-fast`, `base` or `slow` | review |
| One filled button per section, and targets of 44 or more | review |
| Good, bad and waiting shown with an icon and a word | review |

| Token | For |
|---|---|
| `page`, `surface`, `soft` | background, block on it, grouped or chosen area |
| `ink`, `muted` | main text, secondary text |
| `line`, `edge` | faint division, border of a field or control |
| `action`, `quiet` | main action and data, the data that is not the protagonist |
| `accent` | what is waiting for a person |
| `danger` | what went wrong, and nothing else |

## States

Design all of them before calling it done: normal, focus, pressed, busy, empty, error and success. To teach a screen on the first visit, use `guided-tour`. Success of something important gets its own moment, with the next step. A change that can be undone offers Undo instead of asking first.

## Text

- Write the sentence in Portuguese, English and Spanish at the same time. Longer languages must fit too.
- Numbers, money and dates go through `useText()`: `short`, `exact`, `date`. Money is an integer in cents.
- An error arrives as a code. Show it with `error(code)`.

## Where the platforms differ

- **Web:** preferences live in cookies and are read on the server; dragging always has a keyboard way; wide tables become cards.
- **App:** never the website made narrow. Use `LargeTitleList` for lists, `BottomSheet` for details and short forms, `SwipeRow` for the most common action, `ListGroup` for settings. Rows go from edge to edge with a thin divider, without bordered cards. The card deck of the first screen lives in the attention feature; move it to `shared/ui` when a second feature needs it. The main action stays at the bottom, dates and times are touched and not typed, and there is one question at a time. Every gesture also has a touch and an accessibility action.
- **API:** stable `code`, `message` in the language of `Accept-Language`, instants in UTC.

## Example

Request: "say when the customer list is empty". On the website:

```tsx
import { readText } from '@/shared/text/server'
import { EmptyState } from '@/shared/ui/card'

export async function NoCustomers() {
  const { t } = await readText()
  return <EmptyState title={t('customers.empty')}>{t('customers.emptyHint')}</EmptyState>
}
```

The two keys go in `pt-BR.json`, `en.json` and `es.json` of `src/design/locales` in the same change. No color, no literal sentence and no new component were needed.

## Check

Run `npm run check`. Then open the screen in Spanish, in the dark mode and at 360 px, and use it without a mouse. Report what you could not open.
