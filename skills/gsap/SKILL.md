---
name: gsap
description: "Build or debug a web animation with GSAP: tweens, timelines, stagger, ScrollTrigger, React cleanup. Use for sequences, scrubbed or pinned sections and \"o ScrollTrigger não funciona\". For a whole-site motion language, use cinematic-gsap-lenis-motion-system."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/gsap
---

# GSAP

Use CSS for a simple hover or fade. GSAP pays off with sequences, scrubbing, pinning or precise control.

## Timeline

```js
const timeline = gsap.timeline({ defaults: { duration: 0.7, ease: 'power3.out' } })
timeline
  .from('.hero-title', { y: 28, autoAlpha: 0 })
  .from('.hero-copy', { y: 20, autoAlpha: 0 }, '-=0.45')
  .from('.hero-action', { y: 12, autoAlpha: 0 }, '<0.1')
```

Positions: `1.2` absolute, `'+=0.5'` after the end, `'-=0.3'` overlap, `'<'` with the previous start, `'label'`.

## Pinned scrub

```js
gsap.registerPlugin(ScrollTrigger)

gsap
  .timeline({
    scrollTrigger: { trigger: '.story', start: 'top top', end: '+=1200', scrub: 1, pin: true },
  })
  .to('.story-panel-1', { autoAlpha: 0 })
  .from('.story-panel-2', { autoAlpha: 0, y: 40 })
```

## React

```jsx
import { useGSAP } from '@gsap/react'

function Hero() {
  const root = useRef(null)
  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-enter]', { y: 24, autoAlpha: 0, stagger: 0.06 })
      })
    },
    { scope: root },
  )
  return <section ref={root}>…</section>
}
```

`useGSAP` reverts everything created inside it on unmount.

## When something is wrong

| Symptom | Likely cause |
|---|---|
| Starts or ends at the wrong place | Layout changed after setup. Call `ScrollTrigger.refresh()` after fonts and images |
| Never fires | The page scrolls inside another element: set `scroller`. Or the trigger has no height |
| Pinned element jumps | An ancestor has `transform` or `filter`. Move the pin outside it |
| Element stays invisible | Two `from` tweens on the same property, or one interrupted in development. Use `fromTo` or clean up |
| Works once, breaks after navigation | Triggers were not reverted |
| Stutters | Animating size or position, or large blurs. Use transforms and opacity |

Turn on `markers: true` while debugging and remove it before finishing. Several triggers on one page should be created in the order they appear.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
