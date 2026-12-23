---
name: golden-palette
description: "Calculate a complete interface palette from one main color with the golden ratio, then check its contrast and turn it into soft surfaces for light and dark themes. Use when choosing or changing project colors (\"paleta\", \"proporção áurea\", \"troca as cores\")."
license: MIT
metadata:
  category: start
  templates: web-nextjs mobile-expo
---

# Golden palette

One decision, the main color in HSB. The rest is calculated.

| Color | Hue | Saturation | Brightness |
|---|---|---|---|
| Primary | H | S | B |
| Accent | H − 137.5° | S | 95% |
| Light | H | 61.8% | 81% |
| Dark | H | S | B × 0.382 |

When the accent lands on green (90° to 170°), which reads as "done", take the same angle to the other side: H + 137.5°.

```bash
node scripts/palette.mjs 218 62 74
```

Run it from this skill's folder. It prints the four colors and the contrast of the pairs that carry text. Reference example: `220 100 70` gives `#003bb2`, `#97f200`, `#4f79cf` and `#001744`.

HSB is not HSL. With an HSL or hex color, convert it first.

## Choose the main color

- Saturation drives the mood, because the accent repeats it. Around 45 to 65% feels calm and friendly; 90% or more gives a very loud accent.
- White text on the primary needs 4.5:1. If the script says it fails, lower the brightness a little and run it again.
- Start from the brand's color when there is one.

## Use it

- **Dark** for text. **Primary** for actions and the main data series. **Light** for tints, and for actions in the dark theme. **Accent** only for what needs attention, with dark text on it.
- Backgrounds, lines and secondary text are mixes of these four with white, not new colors: about 7% light for the page, 16% for soft areas, 74% dark for secondary text.
- Dark theme: dark is the page, and surfaces get lighter as they come forward.
- Say good, bad and error with an icon and a word. Add one red outside the palette, only for what went wrong.
- Mix in OKLab: the steps look even and never muddy.
- Keep the calculation in one file, and add a test that fails when a color appears anywhere else.

## Example

Request: "a calm blue for a clinic".

```bash
node scripts/palette.mjs 218 62 74
```

| Primary | Accent | Light | Dark | White on primary |
|---|---|---|---|---|
| `#4873bd` | `#bff25c` | `#4f7ecf` | `#1b2c48` | 4.7:1, passes |

If the accent feels loud, lower the saturation, not the accent alone: the accent repeats the saturation of the primary, and changing only one breaks the set.
