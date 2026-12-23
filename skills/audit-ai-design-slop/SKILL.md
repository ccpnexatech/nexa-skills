---
name: audit-ai-design-slop
description: "Review a website, app, screenshot, mockup or UI code for generic generated-looking choices and real usability defects, with evidence and a removal-first fix list. Use for design feedback, an anti-slop review or \"o que está ruim neste design?\". Reports only; it does not edit."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/audit-ai-design-slop
  category: review
  templates: web-nextjs mobile-expo
---

# Audit AI design slop

Find the few removals or corrections that would improve the interface most, while keeping its direction. This is a report: change nothing.

Judge what is visible, not whether an AI made it. No technique is slop by itself. A gradient, serif, dark theme or card is a problem only when it does no job here.

## Inspect

Open the real artifact: rendered pages at the relevant widths, states, copy and, when available, source and console. Every finding needs a location someone can check. What you could not see goes under Unknowns.

## Look for

- **Decoration stacking:** glow, glass, grids, particles or shadows doing the same job twice, or competing with content.
- **Template repetition:** everything in cards, interchangeable icon-title-text tiles, nested rounded boxes, a section order unrelated to the product.
- **Copy clutter:** labels that repeat the heading, empty superlatives, long centered paragraphs.
- **Motion theater:** motion that delays reading, moves targets, blocks input or ignores reduced motion.
- **Fake proof:** invented numbers, logos, testimonials, ratings or dashboards shown as real.
- **Broken basics:** low contrast, clipping, overflow, unclear primary action, missing states, hover-only information, invisible focus, dead links.

For dashboards, also use [the dashboard list](../no-ai-design-slop/references/dashboards.md) when that skill is installed.

## Removal test

For each candidate, name the job it does (information, state, action, hierarchy or brand). If removing it loses nothing, recommend removal. If it does a job badly, recommend the smallest fix inside the existing system. Suggest a replacement only when removal leaves a real gap. Do not propose a new font, palette or art direction unless asked.

## Rank

- **P0:** blocks the task, excludes people, or deceives.
- **P1:** clearly harms understanding, trust or navigation.
- **P2:** repeated noise that weakens hierarchy.
- **P3:** minor polish.

Group repeats under one root cause and lead with the findings that matter most. If you leave lower-priority findings out, say how many and of what kind.

## Example

One line of the findings table, with the detail a developer needs to act:

| Priority | Evidence and location | Harm | Fix |
|---|---|---|---|
| P1 | `/reports`, 390 px: "Export" and "New report" are both filled blue and the same size | Two main actions compete, and the rarer one comes first | Make "Export" quiet and move it after |

Not a finding: "the page uses too many cards". It has no place, no harm and no fix.

## Report

1. **Verdict:** the main problem and what to remove first.
2. **Checked:** screens, states and widths you actually opened.
3. **Findings:** a table with priority, evidence and location, harm, and fix.
4. **Unknowns:** what you could not verify.
