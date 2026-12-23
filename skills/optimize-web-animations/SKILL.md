---
name: optimize-web-animations
description: "Profile and fix slow or leaking web animation: CSS animations, canvas, WebGL, GSAP, timers and listeners. Use for janky scroll, high CPU or a page that gets slower over time (\"página travando\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/codex/optimize-web-animations
  category: review
  templates: web-nextjs
---

# Optimize web animations

Measure, fix the owner of the cost, measure again. The goal is not less motion. It is no work off screen and no leftovers after navigation.

## 1. Baseline

Use a production build, on the route the user named, at the top, middle and end, and at phone width with CPU throttling. Record a performance trace while scrolling, and note long tasks, dropped frames, and what runs when nothing visible is moving.

This lists running CSS animations and transitions that are off screen:

```js
document
  .getAnimations()
  .filter((animation) => animation.playState === 'running')
  .map((animation) => animation.effect?.target)
  .filter((element) => {
    const box = element?.getBoundingClientRect()
    return box && (box.bottom < 0 || box.top > innerHeight)
  })
```

It does not see `requestAnimationFrame` loops. Find those in the trace and the source.

For leaks, go to the route and back ten times, force garbage collection, and compare heap snapshots, DOM nodes and listeners. One larger number is not a leak; steady growth is.

## 2. Fix

| Cost | Fix |
|---|---|
| CSS animation off screen | Toggle `animation-play-state` with one `IntersectionObserver` |
| Canvas or WebGL loop off screen | Stop the loop on exit and when `document.hidden`; clamp the first delta on return |
| Layout on every frame | Animate `transform` and `opacity`; read all sizes before writing |
| Large blur, shadow or filter | Smaller area, or a pre-rendered image |
| Too many canvas pixels | Cap the pixel ratio and the canvas size |
| React render on every frame | Write to a ref or CSS variable |
| Scroll and pointer handlers | Passive listeners, one update per frame |

`will-change` everywhere costs memory. Use it only on elements about to move.

## 3. Clean up

On unmount: cancel frames and timers, disconnect observers, remove listeners with the same function reference, revert GSAP contexts, dispose GPU resources, pause media, and ignore async results that arrive late.

## 4. Prove it

Repeat the same measurements under the same conditions. Confirm visible animations still run, resume after scrolling back, and respect reduced motion.

Report before and after with the device and settings. Say "should be lighter" when you did not measure, and "faster" only when you did.

## Example

A report that proves the gain:

| `/`, production build, CPU 4x slower | Before | After |
|---|---|---|
| Long tasks while scrolling | 14 | 1 |
| Running animations off screen | 23 | 0 |
| DOM nodes after 10 visits | 1,900 to 11,400 | 1,900 to 1,950 |

Cause: each visit created the scroll triggers again. Fix: revert them on unmount. These numbers only show the format; yours come from the trace.
