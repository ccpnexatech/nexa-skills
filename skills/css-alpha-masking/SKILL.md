---
name: css-alpha-masking
description: "Fade the edges of an element with CSS mask gradients, horizontally, vertically or on all sides. Use for scroll rows, marquees, images or text that should dissolve at the edge (\"sumir nas bordas\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/css-alpha-masking
  category: polish
  templates: web-nextjs
---

# CSS alpha masking

A mask fades the element itself, so it works over any background. A colored gradient overlay only works over a matching flat color.

```css
/* left and right */
.fade-x {
  mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}

/* bottom only */
.fade-bottom {
  mask-image: linear-gradient(to bottom, #000 75%, transparent);
}

/* all four sides */
.fade-all {
  mask-image:
    linear-gradient(to right, transparent, #000 12%, #000 88%, transparent),
    linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent);
  mask-composite: intersect;
}
```

Current browsers support the unprefixed property. Add `-webkit-mask-image` with the same value only if the project supports older ones; the prefixed form of `intersect` is `-webkit-mask-composite: source-in`.

## Notes

- Only alpha matters: `#000` shows and `transparent` hides, whatever the theme.
- The mask also hides shadows, outlines and focus rings outside the box. Put it on an inner wrapper when children can receive focus.
- Use a length instead of a percentage (`#000 48px`) when the fade should stay the same at every width.
- On a scrolling row, fade only the side that has more content. A fade at the very start looks like a rendering fault. Toggle it from the scroll position.
- Do not fade text people need to read.
