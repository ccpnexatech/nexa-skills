---
name: design-first-ui-prompting
description: "Turn a vague UI idea into a tight visual spec for generating a screen, page, slide or image. Use when someone asks for a design prompt, a UI brief or consistent variations (\"me ajuda a escrever o prompt dessa tela\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/design-first-ui-prompting
---

# Design-first UI prompting

Prompt with a design system, not a wish. The output is a spec another person or model can follow without asking.

## Spec

Fill only the lines that matter and mark guesses as assumptions.

```text
GOAL        what it is, who it is for, what they should do
FORMAT      size or viewport, safe margins
LAYOUT      grid, placement, reading order
TYPE        families or character, weights, sizes, line height
COLOR       background, text, accent and what the accent means
MATERIAL    borders, radii, shadow, texture
IMAGERY     subject, crop, light; or real product screenshots
COPY        every visible string, exactly as it must appear
STATES      hover, focus, empty, loading, error (for UI)
KEEP OUT    what must not appear
```

## Rules

- Say what you want before what you don't. A concrete value ("12 px radius, 1 px border") beats an adjective ("clean").
- Lock layout, hierarchy and copy first. Then vary one thing at a time: crop, accent, density or background.
- If generated images misspell text, generate them with an empty text area and set the type in code or a design tool.
- Keep references in a local folder and name what to take from each: hierarchy, pacing or material. Do not copy identity, layout or copy.
- For web and artifact work with Claude Opus 5.6, simple visuals are the default. When you want a more finished result, add this line to the request: `Make visuals look better.`

## When the idea is vague

Ask at most the questions that change the layout: the single message, the primary action, and anything that must stay. Choose the rest, state it, and continue.
