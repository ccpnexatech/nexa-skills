---
name: professional-ui
description: "Raise a plain or unfinished screen to product quality: direction, type, color, spacing, states, forms, feedback and copy, with a review checklist. Use when creating or polishing a screen (\"deixa mais profissional\", \"mais amigável\", \"sem graça\", \"estados de erro e vazio\"). When the complaint is excess decoration or an AI look, use no-ai-design-slop."
license: MIT
metadata:
  category: polish
  templates: web-nextjs mobile-expo
---

# Professional UI

Every color, size, space and movement has a reason you can say in one sentence. "It came like that" is what people notice as generic.

## 1. Direction

Before any screen, write:

- **three words** for how it should feel, and test each later choice against them;
- **real content** to design with: true copy, photos and numbers, or a clear label saying it is sample;
- **one signature:** a gesture only this product has, repeated with restraint;
- two or three real references, taking principles and not layouts.

**Hierarchy:** one large element, two medium ones to support it, and everything else small and quiet. One message and one main action per screen. When a design feels weak, raise the contrast before adding anything.

**Signs of a generated interface:** purple gradients, fully rounded buttons, invented reviews, vague copy, the same number shown twice, uneven spacing, everything animated. Premium comes from removing.

## 2. Foundations

- **Type:** a display face with character for titles and a plain one for text. Sizes grow by one ratio, 1.25 by default: 12, 14, 16, 20, 25, 31, 39. Text at 16 px or more with 1.5 to 1.7 line height; subtitles at 1.25, titles at 1 to 1.1, slightly tight. No word alone on the last line (`text-wrap: pretty` and `balance`). Up to 65 characters per line, aligned left. At most three sizes in a component.
- **Color:** one accent, mostly neutrals tinted toward the brand, no pure black or white over large areas. The `golden-palette` skill calculates a set.
- **Space:** multiples of 4. Close means related: 4 to 8 px from label to field, 24 px or more between groups.
- **Surface:** separate with space, then with tone, and only then with a faint line. Never two borders for one job. Outer radius is the inner radius plus the gap between them. Shadows are wide and faint.
- Put all of this in tokens. One change should reach every screen.

## 3. Behavior

- Design every state the component can reach: hover, focus, pressed, disabled, loading, empty, error, success.
- One filled button per section. Touch targets of at least 44 by 44 px. A visible focus ring, 2 px with a 2 px gap.
- **Forms:** visible label, the right input type and autocomplete, the problem beside its field saying how to fix it, focus on the first problem, and typed text kept after a failure.
- **Loading:** show what is ready and use a skeleton with the final shape for the rest. A spinner only for short actions.
- **Feedback:** every action answers. Prefer undo to a confirmation dialog when the action can be reversed.
- **The end is remembered:** finishing something important gets its own screen with what was done, not a notice that vanishes.
- **Micro-interactions:** when the user wants them, name each one in the plan: a check that draws itself, a menu born from its button, a tab that slides, a number that rolls. Do not add them otherwise.
- **Motion:** 150 to 250 ms, ease-out, from the element that caused it, with `transform` and `opacity` only. The more often an action is used, the less it moves; keyboard actions are immediate.

## 4. Words

- A title states the reading. A button says what it does. An empty screen teaches the first step.
- An error says what happened and what to do, without internal codes.
- A number comes with period, comparison and goal.
- Read every translated sentence aloud, in context. Machine translation turns "lint" into "fiapo". Currency, decimal mark and dates follow the language too.
- Sample data agrees with itself: the total is the sum of the parts, and the selected period is the one on the axis.

## 5. Themes and access

- Follow the system theme until the person chooses, remember the choice, and paint the right theme the first time.
- Dark theme: a tinted near-black, surfaces that get lighter as they rise, and calmer accents.
- Text contrast of 4.5:1, controls and large text 3:1. Meaning never by color alone. Everything works by keyboard and with 200% zoom.

## Example

A settings screen that "looks generic":

| Before | After | Reason |
|---|---|---|
| Six cards with border and shadow | Two groups on tone, no border | Space already separates them |
| "Settings" / "Manage your preferences" | "Notifications go to your phone" | The title gives the reading |
| Three filled buttons | One filled "Save", the rest quiet | One main action |
| "Are you sure?" before turning off | Turns off and offers "Undo" | The action can be reversed |
| "Invalid input" at the top | "Use 11 digits, with area code" beside the phone | It says how to fix |

## Review

Open the screen and answer with evidence, not from the code:

1. Are the three words visible in it?
2. What is the first thing seen, and is it the most important?
3. Tab through everything: is the order right and the focus always visible?
4. Submit the form empty, wrong and twice. Cut the network.
5. Measure contrast in both themes and targets on a phone.
6. In grayscale, is anything lost?
7. Remove one line, one size and one color. Did it get worse? If not, leave them out.

Report what you changed and what you could not check. For phone apps, use `mobile-app-ui`. For dashboards, see also `no-ai-design-slop`. For sources, see [references/sources.md](references/sources.md).
