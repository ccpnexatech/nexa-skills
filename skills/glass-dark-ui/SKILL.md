---
name: glass-dark-ui
description: "Build dark translucent panels with blur, thin gradient edges and readable text. Use for glass cards, dark navs, modals and dashboards (\"glassmorphism escuro\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/glass-dark-ui
---

# Dark glass UI

Glass works for a few floating surfaces above rich content. On a flat background there is nothing to see through, and a plain dark surface reads better.

```css
:root {
  --bg: #070b16;
  --glass: rgb(15 23 42 / 0.55);
  --glass-solid: #111a2e;
  --text: #e6ecf5;
  --text-muted: #b3bfd1;
}

.glass {
  position: relative;
  border-radius: 24px;
  color: var(--text);
  background: var(--glass-solid);
  box-shadow: 0 20px 48px rgb(2 6 23 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.1);
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .glass {
    background: linear-gradient(rgb(255 255 255 / 0.06), rgb(255 255 255 / 0.01)), var(--glass);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    backdrop-filter: blur(18px) saturate(140%);
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass {
    background: var(--glass-solid);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

.glass::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(145deg, rgb(148 163 184 / 0.3), rgb(96 165 250 / 0.36) 45%, rgb(148 163 184 / 0.16));
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
}
```

## Rules

- One glass layer. A blurred panel inside a blurred panel is unreliable and muddy.
- Measure text contrast over the brightest thing that can pass behind it. Raise the fill opacity until body text reaches 4.5:1.
- Glow is an accent for one element, not the edge of every card.
- Focus rings must be brighter than the gradient edge.
- Do not blur large scrolling areas or dozens of list rows. Use the solid color there.

## Check

Scroll bright and dark content behind each panel, turn on reduced transparency, and test scrolling on a mid-range phone.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
