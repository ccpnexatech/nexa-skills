---
name: reveal-hover-effect
description: "Reveal a second aligned image through a soft spotlight that follows the cursor. Use for before and after, x-ray, sketch to color and material effects (\"revelar imagem com o mouse\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/reveal-hover-effect
---

# Spotlight reveal

Two images with identical size, crop and focal point. The top one is visible only through a radial mask.

```html
<figure class="reveal" data-reveal-spot>
  <img src="/sketch.webp" alt="Chair, pencil sketch" width="1600" height="1000" />
  <img src="/color.webp" alt="" width="1600" height="1000" />
</figure>
```

```css
.reveal { position: relative; margin: 0; overflow: clip; }
.reveal img { display: block; width: 100%; height: auto; }
.reveal img + img {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mask-image: radial-gradient(
    circle var(--r, 0px) at var(--x, 50%) var(--y, 50%),
    #000 40%,
    rgb(0 0 0 / 0.75) 60%,
    rgb(0 0 0 / 0.4) 75%,
    rgb(0 0 0 / 0.12) 88%,
    transparent
  );
}
```

```js
export function startReveal(figure, radius = 240) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const now = { x: 0, y: 0, r: 0 }
  const goal = { x: 0, y: 0, r: 0 }
  let frame = 0
  let last = 0

  const tick = (time) => {
    const delta = Math.min((time - last) / 1000, 1 / 30)
    last = time
    const ease = still.matches ? 1 : 1 - Math.exp(-7 * delta)
    let moving = false
    for (const key of ['x', 'y', 'r']) {
      now[key] += (goal[key] - now[key]) * ease
      if (Math.abs(goal[key] - now[key]) > 0.1) moving = true
      figure.style.setProperty(`--${key}`, `${now[key].toFixed(1)}px`)
    }
    frame = moving ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  const move = (event) => {
    const box = figure.getBoundingClientRect()
    goal.x = event.clientX - box.left
    goal.y = event.clientY - box.top
    if (now.r < 1) Object.assign(now, { x: goal.x, y: goal.y })
    goal.r = Math.min(radius, box.width * 0.3)
    wake()
  }
  const hide = () => {
    goal.r = 0
    wake()
  }
  figure.addEventListener('pointermove', move)
  figure.addEventListener('pointerleave', hide)
  return () => {
    cancelAnimationFrame(frame)
    figure.removeEventListener('pointermove', move)
    figure.removeEventListener('pointerleave', hide)
  }
}
```

The first move places the light under the cursor instead of sliding it in from the center. The loop stops when everything settles.

## Rules

- Prepare both images from the same source. A one-pixel offset is obvious inside the light.
- Touch and keyboard users do not get hover. If the second image carries information, add a visible toggle button.
- Keep the native cursor visible, and mask one component, not the whole page.

## Check

Enter quickly, leave quickly, scroll while hovering, resize, and load the page with the cursor already over the image.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
