---
name: segmented-field-menu
description: "Build a compact segmented navigation dock with icon and label segments, a clear selected state and a matching footer dock. Use for editorial or landing pages that need a small persistent menu (\"menu segmentado\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/segmented-field-menu
---

# Segmented field menu

A dark, softly raised dock aligned to the same inset as the wordmark. The selected segment flips to dark ink on a pale plate; hover is a smaller change than selection.

## Build

- Housing: 3 to 4 px inner padding, equal segment heights, small radius, tight gaps.
- One icon family. Decorative icons get `aria-hidden="true"`.
- Links for destinations, buttons for actions such as opening a panel.
- The footer dock reuses the same housing and ink tokens, even with other labels.

```html
<nav class="dock" aria-label="Sections">
  <a href="#work" aria-current="location"><svg aria-hidden="true"></svg><span>Work</span></a>
  <a href="#notes"><svg aria-hidden="true"></svg><span>Notes</span></a>
</nav>
```

## Current section

Compare each section with one fixed reading line, for example 35% down the viewport. Trusting whichever observer callback fired last selects the wrong item during fast scrolls. Keep one `aria-current="location"` per dock.

Real fragment links keep the URL, Back button and focus working. Add `scroll-margin-top` to the targets when a header is sticky.

## Small screens

Shorten labels before hiding them. An icon-only control needs an accessible name, a touch target of about 44 px and a visible focus ring.

## Check

Go to the last link, back to the first, then use browser Back. Look at selected plus hover together, long translations, and keyboard order at 320 px.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
