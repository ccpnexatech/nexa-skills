---
name: animation-on-scroll
description: "Reveal elements when they enter the viewport, with IntersectionObserver and CSS and no animation library. Use for scroll reveals and simple staggered entrances (\"animar ao rolar a página\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/animation-on-scroll
---

# Animation on scroll

```css
.has-reveal [data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 700ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--i, 0) * 70ms);
}

.has-reveal [data-reveal].is-visible {
  opacity: 1;
  transform: none;
}
```

```js
export function startReveals(root = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  document.documentElement.classList.add('has-reveal')
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  root.querySelectorAll('[data-reveal]').forEach((element) => {
    observer.observe(element)
  })
  return () => observer.disconnect()
}
```

```html
<li data-reveal style="--i: 0">…</li>
<li data-reveal style="--i: 1">…</li>
```

The hidden state exists only after the script adds `has-reveal`, so the page stays readable without JavaScript.

## Avoid these

- A percentage `threshold` on tall elements: an element taller than the viewport may never reach it. The bottom `rootMargin` handles every size.
- Revealing the hero this way. It delays the largest paint; show it at once or use a load animation.
- A `transform` transition on the same element that has its own hover transform. Wrap it.
- Replaying on every pass. Reveal once unless repetition carries meaning.

## Check

Jump to the page's end with the End key, open an anchor link in the middle, print, and turn on reduced motion. Nothing should stay invisible.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
