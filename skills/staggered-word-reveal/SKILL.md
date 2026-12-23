---
name: staggered-word-reveal
description: "Fade and lift short text word by word when it enters the viewport, with plain JavaScript and CSS. Use for headlines and pull quotes in projects without GSAP (\"texto aparecendo palavra por palavra\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/staggered-word-reveal
---

# Staggered word reveal

```css
.word {
  display: inline-block;
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--i) * 70ms);
}

.is-visible .word {
  opacity: 1;
  transform: none;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

```js
function split(element) {
  const text = element.textContent.trim()
  const label = document.createElement('span')
  label.className = 'sr-only'
  label.textContent = text
  const visual = document.createElement('span')
  visual.setAttribute('aria-hidden', 'true')
  text.split(/\s+/).forEach((part, index) => {
    if (index) visual.append(' ')
    const word = document.createElement('span')
    word.className = 'word'
    word.style.setProperty('--i', index)
    word.textContent = part
    visual.append(word)
  })
  element.replaceChildren(label, visual)
}

export function startWordReveals(root = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  root.querySelectorAll('[data-word-reveal]').forEach((element) => {
    split(element)
    observer.observe(element)
  })
  return () => observer.disconnect()
}
```

The hidden copy gives screen readers the whole sentence. An `aria-label` on a paragraph or plain `span` is not reliably announced, so it is not used here.

## Rules

- Short text only. At 70 ms per word, twenty words already take 1.4 s to start.
- Words, not letters. No bounce, rotation or heavy blur.
- Skip elements with links or inline markup: splitting reads only their text.
- In React, render the words as spans instead of rewriting the DOM.

## Check

Readable without JavaScript and with reduced motion; spaces and line breaks intact; plays once.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
