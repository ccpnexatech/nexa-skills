---
name: marquee-loop
description: "Create a seamless infinite marquee for logos, tags, screenshots or short quotes, with pause and reduced-motion support. Use for logo strips and tickers (\"faixa infinita\", \"carrossel de logos\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/marquee-loop
---

# Marquee loop

Two identical groups sit side by side and the track moves by exactly one group.

```html
<div class="marquee" role="region" aria-label="Integrations">
  <div class="marquee-track">
    <ul class="marquee-group"><li>One</li><li>Two</li><li>Three</li></ul>
    <ul class="marquee-group" aria-hidden="true" inert><li>One</li><li>Two</li><li>Three</li></ul>
  </div>
</div>
```

```css
.marquee {
  --gap: 3rem;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 30s linear infinite;
}

.marquee-group {
  display: flex;
  flex-shrink: 0;
  gap: var(--gap);
  margin: 0;
  padding: 0 var(--gap) 0 0;
  list-style: none;
}

.marquee:hover .marquee-track,
.marquee:focus-within .marquee-track {
  animation-play-state: paused;
}

@keyframes marquee {
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; width: auto; }
  .marquee-group { flex-wrap: wrap; }
  .marquee-group[aria-hidden] { display: none; }
}
```

The trailing padding equals the gap. Without it, the loop jumps by half a gap each cycle.

## Rules

- One group must be at least as wide as the container, or a hole appears. Repeat items inside the group on wide screens.
- Give images fixed dimensions, so late loading does not change the width.
- Movement longer than five seconds needs a way to stop it. Hover does not exist on touch, so add a pause button when the content matters.
- Do not put text people must read, or the only copy of a link, in a marquee.
- Speed is distance over time: 40 to 80 px per second reads calmly.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
