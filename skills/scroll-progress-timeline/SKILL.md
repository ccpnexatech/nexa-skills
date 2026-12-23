---
name: scroll-progress-timeline
description: "Turn an ordered process, history or roadmap into a timeline whose line fills as the reader scrolls. Use for steps, case studies and service processes (\"linha do tempo com scroll\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/scroll-progress-timeline
---

# Scroll progress timeline

An ordered list first. The line and the active state are extras.

```html
<ol class="timeline" data-timeline>
  <li><h3>Set the direction</h3><p>…</p></li>
  <li><h3>Build the system</h3><p>…</p></li>
</ol>
```

```css
.timeline { position: relative; list-style: none; padding-left: 2.5rem; }
.timeline li { position: relative; padding-bottom: 4rem; }
.timeline li::before {
  content: '';
  position: absolute;
  z-index: 1;
  left: -2.5rem;
  top: 0.35rem;
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--line);
  border-radius: 50%;
  background: var(--page);
}
.timeline li.is-reached::before { border-color: var(--accent); background: var(--accent); }
.timeline::before,
.timeline::after {
  content: '';
  position: absolute;
  left: 0.4375rem;
  top: var(--start, 0);
  height: var(--length, 100%);
  width: 2px;
  background: var(--line);
}
.timeline::after { background: var(--accent); transform: scaleY(var(--progress, 1)); transform-origin: top; }
```

```js
export function startTimeline(list, anchor = 0.6) {
  const items = [...list.children]
  const DOT = 11.6 // center of the dot, from the top of the item, in px
  let frame = 0

  const paint = () => {
    frame = 0
    const top = list.getBoundingClientRect().top
    const centers = items.map((item) => item.offsetTop + DOT)
    const length = centers.at(-1) - centers[0]
    const head = innerHeight * anchor - top
    const progress = length > 0 ? Math.min(1, Math.max(0, (head - centers[0]) / length)) : 1
    list.style.setProperty('--start', `${centers[0]}px`)
    list.style.setProperty('--length', `${length}px`)
    list.style.setProperty('--progress', progress)
    items.forEach((item, index) => {
      item.classList.toggle('is-reached', head >= centers[index])
    })
  }
  const schedule = () => {
    frame ||= requestAnimationFrame(paint)
  }
  const resizer = new ResizeObserver(schedule)
  resizer.observe(list)
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  schedule()
  return () => {
    cancelAnimationFrame(frame)
    resizer.disconnect()
    removeEventListener('scroll', schedule)
    removeEventListener('resize', schedule)
  }
}
```

The line runs between the first and last dots, not between the section edges, so the head and the active step always agree. Without JavaScript the line is full.

## Rules

- The fill follows the scroll directly, so it is fine with reduced motion. Extra entrance animation is not.
- Inactive steps stay fully readable. Do not dim them below normal contrast.
- Alternating sides only on wide screens and with similar text lengths. Phones get one column.
- If people can jump to steps, use links with real anchors and `scroll-margin-top`.
- If the last step can never reach the reading line, add space below or raise `anchor`.

## Check

Two steps and ten, uneven lengths, late images, 200% zoom, a jump to an anchor, fast reverse scroll.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
