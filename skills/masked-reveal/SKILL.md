---
name: masked-reveal
description: "Reveal a heading word by word from behind an overflow mask with GSAP ScrollTrigger. Use for hero and section titles in projects that already use GSAP. Without GSAP, use staggered-word-reveal."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/masked-reveal
  category: motion
  templates: web-nextjs
---

# Masked reveal

Words rise from below an invisible edge. Use it on headings, not paragraphs, and not on text containing links or inline markup.

GSAP's SplitText is included in the free package from version 3.13 and handles masks and accessibility:

```js
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export function startMaskedReveals(root = document) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    root.querySelectorAll('[data-masked-reveal]').forEach((heading) => {
      SplitText.create(heading, {
        type: 'words',
        mask: 'words',
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.words, {
            yPercent: 110,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.035,
            scrollTrigger: { trigger: heading, start: 'top bottom', once: true },
          }),
      })
    })
  })
  return () => media.revert()
}
```

`top bottom` starts when the element enters the screen. A later line, such as `top 82%`, is never reached by what sits at the very end of the page, and `clamp()` holds what is already visible at the top.

Returning the animation from `onSplit` lets GSAP keep its progress when it splits again, which `autoSplit` does only when splitting by lines.

## Tune

- Duration 0.7 to 0.9 s, stagger 0.025 to 0.045 s per word.
- If descenders (g, j, p) are cut, add `padding-bottom: 0.12em` with an equal negative margin to the mask.
- For very large type, split by lines instead: `type: 'lines', mask: 'lines'`, stagger about 0.1 s.

## Check

The heading is readable without JavaScript and with reduced motion, a screen reader reads one sentence, line breaks match the unsplit heading, and it plays once.
