---
name: progressive-blur
description: "Create a blur that grows gradually toward the top or bottom edge of a page or container, using stacked backdrop-filter layers. Use under floating headers and docks (\"blur gradual\", \"blur progressivo\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/progressive-blur
---

# Progressive blur

One `backdrop-filter` with a mask looks like a blurred box fading out. Stacked layers, each stronger and closer to the edge, look like depth.

```html
<div class="edge-blur" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
```

```css
.edge-blur {
  --to: to top; /* strongest at the top edge */
  position: fixed;
  inset: 0 0 auto;
  height: 7rem;
  z-index: 5;
  pointer-events: none;
}

.edge-blur.at-bottom {
  --to: to bottom;
  inset: auto 0 0;
}

.edge-blur i {
  position: absolute;
  inset: 0;
  -webkit-backdrop-filter: blur(var(--blur));
  backdrop-filter: blur(var(--blur));
  mask-image: linear-gradient(var(--to), transparent var(--from), #000 calc(var(--from) + 20%));
}

.edge-blur i:nth-child(1) { --blur: 1px; --from: 0%; }
.edge-blur i:nth-child(2) { --blur: 2px; --from: 20%; }
.edge-blur i:nth-child(3) { --blur: 4px; --from: 40%; }
.edge-blur i:nth-child(4) { --blur: 8px; --from: 60%; }
.edge-blur i:nth-child(5) { --blur: 16px; --from: 80%; }
```

## Notes

- It needs moving or detailed content behind it. Over a flat color nothing shows.
- An ancestor with `opacity`, `filter`, `mask` or its own `backdrop-filter` limits what can be blurred. If the effect vanishes, move the element closer to `body`.
- Blur does not guarantee contrast. Put a faint page-colored gradient under header text.
- Every layer costs GPU time. Keep the area short, use three layers on weak devices, and measure scrolling on a real phone.
- Place it above content and below menus and dialogs.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
