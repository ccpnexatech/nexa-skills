---
name: no-ai-design-slop
description: "Remove what makes an interface look generated: decoration without a job, card grids, generic copy, fake proof, cluttered dashboards. Use for \"tira a cara de IA\", \"está genérico\", \"cheio de enfeite\", and as a last pass before finishing a page. It removes; to improve hierarchy, states, forms and copy, use professional-ui. For a report without edits, use audit-ai-design-slop."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/no-ai-design-slop
  category: polish
  templates: web-nextjs mobile-expo
---

# No AI design slop

Slop is a choice made by reflex instead of for this product. Suspect anything that could be pasted into an unrelated product unchanged, that fights the local system, or that carries no information, state, action, hierarchy or brand meaning.

## Before designing

Read the local tokens, components, screenshots and any `DESIGN.md`. Then settle, in a few lines: the audience, the main task, the primary action, and one visual idea for this surface. With no system in place, define a small one first: type roles, spacing steps, palette, radii, borders, shadows, icons, motion.

Keep established decisions unless a redesign was requested. On a narrow edit, fix that surface and leave the rest alone.

## While designing

- One focal point per view and one clear primary action per flow.
- Proximity before containers; size and weight before labels, pills and eyebrows.
- Cards only for content that is really a repeated, separate thing.
- Sections follow the product's story, not a default landing-page order.
- Real screenshots, real copy, honest placeholders. Never invent customers, numbers, ratings or activity.
- Motion explains state, cause or place. Reading and controls stay still, and reduced motion gets a complete static view.
- One strong authored moment beats several unrelated effects.

For dashboards and metrics screens, read [references/dashboards.md](references/dashboards.md).

## Removal test

For each suspect element, name its job and imagine it gone. If nothing is lost, delete it. If something is lost, make the smallest correction with the existing system. Do not fill the gap with a new effect, and do not flatten a distinctive choice into a neutral template: density, humor and asymmetry can be the point.

## Example

The removal test on a dashboard header:

| Element | Job | Decision |
|---|---|---|
| "Good morning, Ana 👋" | none | remove; the period filter takes the place |
| Colored icon on each number | none, the label already says it | remove |
| "+12%" in a pill | says the change, not whether it is good | keep, as "12% more than last month, goal 120" |
| Purple gradient behind the title | none | remove |
| Uneven column widths | the first chart is the one people use | keep, it is hierarchy |

## Before finishing

Open the rendered result at a phone width and a desktop width and check:

- the main content or action is obvious at a glance;
- no clipping, overlap, overflow or weak contrast;
- the states this flow needs exist: hover, focus, loading, empty, error, disabled, success;
- every remaining decorative layer has a reason you can say in one sentence.

Run the check from this skill's folder on what you changed. It names the file and line of the habits that code can show, such as small text, purple gradients and emoji. It does not judge composition: an empty list is not a good design.

```bash
node scripts/check-screen.mjs <file or folder>
```

To keep one on purpose, write `design-ok: reason` beside it.

Report what you removed or corrected and why. No authorship guess and no taste score.
