---
name: image-to-code
description: "Turn a design image, screenshot, mockup or generated reference into a faithful responsive web page. Use when the user provides a picture to build from, or wants a visual concept made first and then coded (\"transforma essa imagem em código\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/image-to-code
  category: build
  templates: web-nextjs
---

# Image to code

The image is the spec and the code is the translation. Do not improve it into a different design.

## 1. Get the reference

- **An image was provided:** use it. Ask for a larger version only if text or controls cannot be read.
- **No image, and an image tool is available:** generate one image per section, large enough to read the text. See [references/generating-references.md](references/generating-references.md).
- **No image and no image tool:** say so, write a short visual spec (layout, type, palette, spacing, imagery) and build from that.

## 2. Read it

Before coding, write down what the image shows. [references/reading-an-image.md](references/reading-an-image.md) has the full list. At minimum:

- section order, grid and alignment;
- exact visible text and where lines break;
- type roles with size and weight relationships;
- palette with the role of each color;
- spacing rhythm, radii, borders, shadows;
- buttons, inputs, media frames and their proportions.

Mark each value as measured, estimated or unknown. Estimates are fine; hiding them is not.

## 3. Build

1. Put the measured values into tokens.
2. Build structure and text first, with semantic HTML.
3. Match the reference at its own width before any other width.
4. Then adapt to phones and small laptops: keep hierarchy and mood, not pixel positions.
5. Add the states a picture cannot show: hover, focus, error, loading.

When a detail is unclear, follow the visible design language, then the layout logic, then the simplest option that fits both. Real text stays text; never ship the reference image as the page.

## 4. Compare

Screenshot the page at the reference's size and put the two side by side. Fix in this order: structure, proportions, type, spacing, color, details. Repeat until the remaining differences are ones you can name and justify.

Report those differences, anything you estimated, and any image or font that needs a license.

## Example

What reading an image produces, before any code:

| Part | Reading | Certainty |
|---|---|---|
| Frame | 1440 wide, content 1120, 12 columns | measured |
| Title | about 56 px, tight, breaks after "every" | measured |
| Typeface | geometric sans, close to Manrope | estimated |
| Primary button | 48 px high, radius 12, `#2f5fc4` | measured |
| Menu on a phone | not shown | unknown: a simple sheet, listed in the report |

## Finish

Compare with the reference once more and fix the differences. Use your own judgment only for what the image does not show: states and other widths.
