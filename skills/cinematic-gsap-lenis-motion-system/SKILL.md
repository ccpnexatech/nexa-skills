---
name: cinematic-gsap-lenis-motion-system
description: "Set up a site-wide motion system with GSAP, ScrollTrigger and Lenis: smooth scroll, reveals, parallax, pinned scenes, magnetic hover and cursor. Use when a whole site needs one connected motion language. For a single animation, use gsap."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/cinematic-gsap-lenis-motion-system
  category: motion
  templates: web-nextjs
---

# Cinematic motion system

Smooth, slightly delayed and quiet. Motion guides reading order; it never competes with it.

## Tokens

| Use | Value |
|---|---|
| Ease | `power3.out`, `power4.out`, `expo.out` |
| Reveal | 0.75 to 1.1 s, start `top bottom`, once |
| Hover | 0.35 to 0.6 s |
| Scrub | 0.8 to 1.4 |
| Stagger | words 0.035 to 0.07 s, lines 0.08 to 0.14 s, cards 0.06 to 0.1 s |

No bounce, large scale jumps or abrupt cuts.

## Setup

```bash
npm i gsap lenis
```

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function startMotion(root = document) {
  const media = gsap.matchMedia()

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ lerp: 0.08, anchors: true })
    const raf = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    root.querySelectorAll('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 32,
        opacity: 0, // not autoAlpha: links inside must stay reachable with Tab
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: { trigger: element, start: 'top bottom', once: true },
      })
    })

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  })

  return () => media.revert()
}
```

Call it after the DOM exists, and call the returned function on route change or unmount. Run `ScrollTrigger.refresh()` after fonts and images change the layout.

Content must be visible in plain HTML. Because `gsap.from` sets the hidden state itself, visitors without JavaScript or with reduced motion see the finished page.

`top bottom` starts when the element enters the screen. A later line, such as `top 82%`, is never reached by what sits at the very end of the page, and `clamp()` holds what is already visible at the top.

Recipes for split text, image reveals, parallax, pinned scenes, magnetic hover, cursor and pointer depth: [references/recipes.md](references/recipes.md). Read only the ones the page uses.

## Choreography

- Hero: background, headline, supporting text, action. The action is usable before the sequence ends.
- Sections: heading, media, details.
- Pinned scenes: one idea per screen, and the pin always ends.
- Background moves slower than content; text stays almost still.

## Check

- Works with JavaScript off, reduced motion, touch and keyboard.
- Only one smooth-scroll engine is running.
- No pinned scene overlaps the next section, at phone width too.
- After leaving and returning to the route, triggers are not duplicated: `ScrollTrigger.getAll().length` is stable.
