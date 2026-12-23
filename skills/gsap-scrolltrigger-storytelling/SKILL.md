---
name: gsap-scrolltrigger-storytelling
description: "Design and build a scroll-driven product story: pinned stage, scenes tied to scroll, progressive UI reveals and clean handoffs. Use for sticky product walkthroughs and scrollytelling (\"storytelling com scroll\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/gsap-scrolltrigger-storytelling
  category: motion
  templates: web-nextjs
---

# Scroll storytelling

Each stretch of scroll shows one new fact about the product. If a scene adds no fact, cut it.

## Plan first

Write the scenes as a table and build from it:

| Scene | What the visitor learns | What changes on stage | Scroll |
|---|---|---|---|
| 1 | The problem in the current tool | Cluttered screen, one row highlighted | 80vh |
| 2 | One action fixes it | Rows group, the total counts up | 100vh |

Three to five scenes is usually enough. The real interface is the stage, not decoration around it.

## Build

`section` is the `.story` element. The scenes share one stage only where the pin runs; elsewhere they stay stacked:

```css
@media (min-width: 900px) and (prefers-reduced-motion: no-preference) {
  .story { position: relative; height: 100vh; }
  .story [data-scene] { position: absolute; inset: 0; }
}
```

```js
function story(section) {
  const scenes = gsap.utils.toArray('[data-scene]', section)
  const timeline = gsap.timeline({
    defaults: { duration: 1, ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${scenes.length * window.innerHeight}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
  scenes.forEach((scene, index) => {
    timeline.addLabel(`scene-${index}`)
    if (index > 0) timeline.from(scene, { autoAlpha: 0, y: 40 })
    timeline.to({}, { duration: 0.6 }) // time to read
    if (index < scenes.length - 1) timeline.to(scene, { autoAlpha: 0, y: -40 })
  })
  return timeline
}
```

Set it up inside `gsap.matchMedia()` with the same query as the CSS. Elsewhere, the same scenes are ordinary stacked sections with an image each. Write that version first: it is also what search engines and people without JavaScript get.

## Rules

- Scenes are real HTML in reading order. Hidden scenes must not hold keyboard focus.
- One easing family; big transitions only between scenes.
- Text contrast holds in every intermediate frame.
- No pin longer than the story needs. The visitor can always scroll past.

## Check

Scroll slowly, fast, backwards, and by keyboard. Reload in the middle. Resize across the breakpoint. Look at a frame halfway through each transition: that is where overlaps show.
