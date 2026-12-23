# Motion recipes

Each function belongs inside the `media.add` callback of `startMotion`, so reduced motion and cleanup are already handled. Functions that add listeners return a cleanup function; call it from that same callback.

Reveals created before a pinned scene ignore the space it adds and fire too early. After creating the pinned scenes, call `ScrollTrigger.sort()` and then `ScrollTrigger.refresh()`.

## Words

Use on short headings without links. The full sentence stays available to screen readers.

```js
function revealWords(heading) {
  const text = heading.textContent.trim()
  const label = document.createElement('span')
  label.className = 'sr-only'
  label.textContent = text
  const visual = document.createElement('span')
  visual.setAttribute('aria-hidden', 'true')
  text.split(/\s+/).forEach((part, index) => {
    if (index) visual.append(' ')
    const mask = document.createElement('span')
    const word = document.createElement('span')
    mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top'
    word.style.display = 'inline-block'
    word.textContent = part
    mask.append(word)
    visual.append(mask)
  })
  heading.replaceChildren(label, visual)
  gsap.from(visual.querySelectorAll('span > span'), {
    yPercent: 110,
    duration: 0.9,
    ease: 'power4.out',
    stagger: 0.05,
    scrollTrigger: { trigger: heading, start: 'top bottom', once: true },
  })
}
```

`.sr-only` is the usual visually hidden class.

## Image

```js
function revealImage(figure) {
  gsap
    .timeline({ scrollTrigger: { trigger: figure, start: 'top bottom', once: true } })
    .from(figure, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'power4.out' })
    .from(figure.querySelector('img'), { scale: 1.08, duration: 1.2, ease: 'power4.out' }, 0)
}
```

## Parallax

The image is taller than its frame (`height: 115%`, frame `overflow: hidden`), so the travel never exposes an edge.

```js
function parallax(image) {
  gsap.to(image, {
    yPercent: -13,
    ease: 'none',
    scrollTrigger: { trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
  })
}
```

## Horizontal pinned scene

```js
function horizontalScene(section) {
  const track = section.querySelector('[data-track]')
  const distance = () => Math.max(0, track.scrollWidth - section.clientWidth)
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${distance()}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  })
}
```

On phones, prefer a normal swipeable row with `scroll-snap-type`.

## Magnetic hover

```js
function magnetic(element, strength = 0.18) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  const x = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' })
  const y = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' })
  const move = (event) => {
    const box = element.getBoundingClientRect()
    x((event.clientX - box.left - box.width / 2) * strength)
    y((event.clientY - box.top - box.height / 2) * strength)
  }
  const leave = () => {
    x(0)
    y(0)
  }
  element.addEventListener('pointermove', move)
  element.addEventListener('pointerleave', leave)
  return () => {
    element.removeEventListener('pointermove', move)
    element.removeEventListener('pointerleave', leave)
  }
}
```

The same `quickTo` pattern drives a cursor follower (listen on `document`, keep the native cursor visible) and pointer depth (one listener per section, a different strength per layer, a few pixels of travel).
