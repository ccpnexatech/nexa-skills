---
name: css-border-gradient
description: "Add a thin gradient border to a card, panel, button or nav, over solid or complex backgrounds. Use when a surface needs a refined edge (\"borda gradiente\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/css-border-gradient
---

# Gradient border

## Solid surface

```css
.gradient-border {
  --surface: #0d121d;
  border: 1px solid transparent;
  border-radius: 20px;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    linear-gradient(145deg, rgb(255 255 255 / 0.34), rgb(125 92 255 / 0.36), rgb(255 255 255 / 0.08))
      border-box;
}
```

The surface must be opaque here, or the gradient shows through the whole card.

## Translucent or image surface

```css
.gradient-border-mask {
  position: relative;
  border-radius: 20px;
}

.gradient-border-mask::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(145deg, rgb(255 255 255 / 0.34), rgb(125 92 255 / 0.36), rgb(255 255 255 / 0.08));
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
}
```

`mask-composite` comes after `mask`, because the shorthand resets it.

## Taste

- 1 px. Use 2 px only for one large or selected surface.
- Two neutral stops and at most one brand color, most of them under 0.4 alpha.
- One level of the hierarchy at a time: the selected plan, not every card.
- Light and dark themes need different alphas. Check each.

## Check

No second border underneath, corners match the surface, and focus and selection are still visible without relying on the gradient.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
