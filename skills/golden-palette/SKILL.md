---
name: golden-palette
description: "Choose colors with color theory: a background, a solid and a highlight, each with a role, an area and a measured contrast, then grow them into a full interface palette for light and dark themes. Use when choosing or changing the colors of a brand, a logo or a project (\"paleta\", \"teoria das cores\", \"cor de destaque\", \"troca as cores\")."
license: MIT
metadata:
  category: start
  templates: web-nextjs mobile-expo
---

# Golden palette

A palette is three roles, not three favorite colors. One flat color alone gives the eye nowhere to go.

| Role | Area | Job | Where it sits |
|---|---|---|---|
| Background | about 60% | gives the others room | very light or very dark, low chroma, the hue of the solid |
| Solid | about 30% | carries the shape, the text and the brand | the other end of lightness |
| Highlight | about 10% | says "look here", once | between the two in lightness, the most vivid of the three |

The areas are a starting point, not a law.

## Choose in this order

1. **Lightness first.** Separate the three in gray before thinking of hue. A highlight that has to read on both the background and the solid needs 3:1 against each, which puts it near the middle: OKLCH lightness of about 0.58 to 0.68. Yellow and lime live near 0.9, so they work on a dark solid and disappear on a light background.
2. **Solid.** Pick the hue from the subject: the place, the material, the hour of the day. Avoid the color every competitor uses.
3. **Background.** The hue of the solid with a chroma near 0.02. Relatives read as one family.
4. **Highlight.** The hue that leaves the family. How far decides the mood:

| Distance from the solid | Mood | Risk |
|---|---|---|
| 20 to 65 degrees, neighbors | warm, close | needs a large step in lightness |
| 65 to 150 degrees | lively | check the vibration at the edges |
| 150 to 180 degrees, complement | strongest pull | tiring over large areas |
| any, with a neutral solid | sober | the highlight does all the work |

5. **Give the highlight a meaning.** In a logo it marks the part that tells the story. In a screen it marks the one thing to do or notice. Used twice in the same view, it stops being a highlight.

The reasons and the sources are in [references/color-theory.md](references/color-theory.md).

## Measure

Run from this skill's folder:

```bash
node scripts/trio.mjs "#fdeef0" "#4a0f2e" "#f04e23"   # checks a trio
node scripts/trio.mjs --from "#4a0f2e"                # suggests trios for one solid
```

It prints lightness, chroma and hue in OKLCH, the kind of harmony, the contrasts, and whether the highlight survives three kinds of color blindness. The suggestions are arithmetic: look at them before you trust them.

Then look, because numbers do not see:

- in gray: are there still three steps?
- inverted, with the solid as the background and the same highlight;
- at 16 px, and on a photo;
- next to the red that means error, when the highlight is red or orange. If they can be confused, change the highlight or say the error with an icon and a word.

Show the colors on the real thing, a logo, a screen, a badge, never as loose swatches.

## Grow it into an interface

When the project needs the full set of tones, start from the solid in HSB:

```bash
node scripts/palette.mjs 218 62 74
```

It gives primary, accent, light and dark. The accent sits 137.5 degrees away, the golden angle. That is a repeatable starting point, not a proof of harmony: check the accent with `trio.mjs` and move it when it fails. When it lands on green (90 to 170 degrees), which reads as "done", the script takes the same angle to the other side.

- **Dark** for text. **Primary** for actions and the main data series. **Light** for tints, and for actions in the dark theme. **Accent** only for what needs attention, with dark text on it.
- White text on the primary needs 4.5:1. If the script says it fails, lower the brightness a little and run it again.
- Lines, soft areas and secondary text are mixes of these colors with the background, in OKLab, not new colors.
- Dark theme: dark is the page, and surfaces get lighter as they come forward.
- Say good, bad and error with an icon and a word. Add one red outside the palette, only for what went wrong.
- When each customer or event brings its own color, keep the interface neutral and give the brand trio to the logo, the opening and the empty states.
- Keep the calculation in one file, and add a test that fails when a color appears anywhere else.

HSB is not HSL. With an HSL or hex color, convert it first.

## Example

Request: "colors for the logo of an events app". The mark is a person: a round head over a ticket bent into two raised arms.

| | Weak | Better |
|---|---|---|
| Colors | one green for everything | background `#fdeef0`, solid `#4a0f2e`, highlight `#f04e23` |
| What the eye does | sees a single shape and has to be told it is a person | sees the head first, then the arms |
| Why | no difference in hue or lightness inside the mark | neighbors, 42 degrees apart, with three steps of lightness |
| Contrast | 4.4:1 for the green `#0d8a5f` on white | solid 13.3:1, highlight 3.2:1 on the background and 4.2:1 on the solid |
