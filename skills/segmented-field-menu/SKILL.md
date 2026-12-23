---
name: segmented-field-menu
description: "Build a compact segmented navigation dock with icon and label segments, a clear selected state and a matching footer dock. Use for editorial or landing pages that need a small persistent menu (\"menu segmentado\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/ui/segmented-field-menu
  category: polish
  templates: web-nextjs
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

## Example

```css
.dock {
  display: inline-flex;
  gap: 2px;
  padding: 4px;
  border-radius: 14px;
  background: var(--dock, #1b2130);
}
.dock a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding-inline: 14px;
  border-radius: 10px; /* outer radius minus the padding */
  color: #d5dbe8;
  text-decoration: none;
}
.dock svg { width: 18px; height: 18px; }
.dock a:hover { background: rgb(255 255 255 / 0.08); }
.dock a[aria-current] { background: #eef1f8; color: #1b2130; }
.dock a:focus-visible { outline: 2px solid #9db8ff; outline-offset: 2px; }
```

## Check

Go to the last link, back to the first, then use browser Back. Look at selected plus hover together, long translations, and keyboard order at 320 px.
