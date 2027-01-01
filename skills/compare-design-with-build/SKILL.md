---
name: compare-design-with-build
description: "Put the approved design and the running screen side by side, in the same state and size, list every difference and fix until they match. Use when someone asks if the product looks like what was approved (\"quero idêntico\", \"confere com o layout\", \"ficou diferente do design\"). To build a screen from one picture, use image-to-code. To compare with other people's work, use audit-reference-originality."
license: MIT
metadata:
  category: review
  templates: web-nextjs mobile-expo
---

# Compare the design with the build

Green tests prove behavior. They do not prove that the screen is the one that was approved. The result here is a page with pairs of pictures, and a list of differences that shrinks.

## 1. Fix the reference

- Agree on one source: the last approved board. Write its date. Older pictures leave the folder.
- List every screen **and state** in it: empty, error, loading, full, long name, signed out. Count them. The count is the denominator of the report.
- A part of the design that the server cannot do is a decision, not a difference. Hide it, write it down and tell the person.

## 2. Take the same picture twice

Same width, height, scale, language, letter size, theme, date and data. A different name or hour hides real differences behind false ones.

- Reach the state by touching the product, not by forcing it in code. The path is part of the design.
- Wait for images and fonts, and stop motion.
- Name both files the same: `design/ticket-open.png`, `build/ticket-open.png`.

```bash
node scripts/compare.mjs design build compare.html
```

[scripts/compare.mjs](scripts/compare.mjs) writes one page with design, build and difference, and names the screens without a pair. It exits with 1 while a pair is missing.

## 3. Read in this order

| Look for | Because |
|---|---|
| What is there and what is not | a missing block is worse than a wrong margin |
| Order and path | the first tap may lead somewhere else |
| Text | words change without anyone noticing |
| Letter, size and weight | it changes every screen at once |
| Space and alignment | repeated in every block |
| Color, border, shadow and icon | visible, but rarely blocks the use |

Fix what repeats first: one shared component repairs twenty screens. Then compare again **all** the screens that use it.

## 4. Say what you did not compare

Report "35 of 96 states compared, 61 not", never "identical". Rendering of fonts and shadows differs between a browser and a phone: confirm at least the main path on a real device or emulator.

## Example

Weak: "The screens now follow the design."

Better (invented numbers):

> Compared 35 of 96 states, at 390 × 844, with the board of March 3.
> - Fixed: letter, icons, bottom bar, and the order of the event page.
> - Different on purpose: no card payment, because the server only simulates it.
> - Not compared: the 12 optional blocks of the organizer, and the iPhone.

## Check

1. Open `compare.html` and look at every pair at full size, not only at the difference.
2. Change one color on purpose. Does the difference show it?
3. Ask the person who approved it to choose three screens at random.
