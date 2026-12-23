---
name: no-ai-design-slop
description: "Quality gate to apply while creating or changing any website, app screen, component or design code, so the result fits the product instead of generic generated defaults. Use during UI work or for an anti-slop cleanup (\"tira a cara de IA\"). For a report without edits, use audit-ai-design-slop."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/no-ai-design-slop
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

## Before finishing

Open the rendered result at a phone width and a desktop width and check:

- the main content or action is obvious at a glance;
- no clipping, overlap, overflow or weak contrast;
- the states this flow needs exist: hover, focus, loading, empty, error, disabled, success;
- every remaining decorative layer has a reason you can say in one sentence.

Report what you removed or corrected and why. No authorship guess and no taste score.
