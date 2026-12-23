---
name: company-logos
description: "Add real company or tool logos consistently to integration grids, customer rows and badges, from a maintained icon source. Use when a design needs brand marks (\"logos de empresas\", \"integrações\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/company-logos
---

# Company logos

A logo is a claim. Show a company as a customer or partner only when that is true. For integrations, show only what the product supports. Without honest marks, remove the row.

## Source

1. The company's own press kit, following its rules.
2. [Simple Icons](https://simpleicons.org) for single-color marks: `npm i simple-icons`, or the `simple-icons` set in Iconify.
3. The name in text, when no permitted mark exists.

Do not take logos from image search, and do not redraw them. Icon packages license the drawing; the trademark still belongs to the company.

Store the files with the project. A row that depends on a remote icon service breaks when the service does.

## Consistency

- Match visual weight, not bounding boxes: wide wordmarks need less height than compact symbols. Adjust each by eye inside equal cells.
- One treatment per row: all single-color or all original colors.
- Leave clear space around each mark. Do not crop, stretch, rotate or recolor beyond what the brand allows.

## Accessibility

- Give the name once: `alt="Stripe"`, or `aria-hidden="true"` when the name is written beside it.
- For inline SVG, use `role="img"` and `aria-label`.
- Check contrast in dark mode: black marks vanish on dark backgrounds.
