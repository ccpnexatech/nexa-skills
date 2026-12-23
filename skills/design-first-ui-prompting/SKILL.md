---
name: design-first-ui-prompting
description: "Turn a vague UI idea into a tight visual spec for generating a screen, page, slide or image. Use when someone asks for a design prompt, a UI brief or consistent variations (\"me ajuda a escrever o prompt dessa tela\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/design-first-ui-prompting
  category: start
  templates: web-nextjs mobile-expo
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

## Example

Request: "a login screen, clean and modern". "Clean and modern" decides nothing. The spec does:

```text
GOAL      staff of a clinic sign in at the start of the shift
FORMAT    phone 390 x 844, desktop 1440 x 900
LAYOUT    one column of 360 px, left aligned, logo above the title
TYPE      title 25 px semibold, text 16 px, labels 14 px
COLOR     page #f4f6fb, text #14203b, action #2f5fc4 (assumption: brand blue)
COPY      "Entrar" / "E-mail" / "Senha" / "Esqueci a senha"
STATES    wrong password beside the field, sending, no connection
KEEP OUT  illustration, gradient, sign-up offer
```
