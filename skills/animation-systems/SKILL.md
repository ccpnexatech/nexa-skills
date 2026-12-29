---
name: animation-systems
description: "Define a product's motion language: durations, easing, choreography, reduced motion and performance rules, as reusable tokens. Use when motion feels inconsistent or a product needs motion guidelines (\"sistema de animação\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/animation-systems
  category: motion
  templates: web-nextjs mobile-expo
---

# Animation system

Motion earns its place when it explains hierarchy, confirms an action, or keeps a sense of place. If removing it loses nothing, remove it.

## Tokens

```css
:root {
  --motion-instant: 120ms; /* press, hover */
  --motion-fast: 200ms;    /* toggle, tab, popover */
  --motion-medium: 320ms;  /* drawer, dialog, toast */
  --motion-slow: 600ms;    /* section entrance */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); /* entering */
  --ease-in: cubic-bezier(0.5, 0, 0.75, 0);  /* leaving */
  --ease-move: cubic-bezier(0.65, 0, 0.35, 1); /* moving on screen */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-instant: 1ms;
    --motion-fast: 1ms;
    --motion-medium: 1ms;
    --motion-slow: 1ms;
  }
}
```

Exits run shorter than entrances. Stagger 40 to 90 ms per item, and cap the total so the last item does not arrive late. Larger elements and longer distances take the longer durations.

## Primitives

| Primitive | Use | Recipe |
|---|---|---|
| Fade and rise | text, cards | opacity, 12 to 24 px |
| Scale and fade | popover, menu | 0.98 to 1, from the trigger's side |
| Slide | drawer, step | `translate` from the edge it belongs to |
| Shared element | tab indicator, card to detail | FLIP or View Transitions |
| Glide | the selected item of a menu or tab bar | one highlight moves, instead of one going out and another lighting up |
| Pop | a small thing just chosen or finished | 0.86 to 1 with a slight overshoot, in place |

## Rules

- Animate `transform` and `opacity`. Animating size or position forces layout.
- Overshoot only on a small object that stays where it is. What crosses the screen arrives without bouncing.
- One eye-catching movement per component.
- Never make a result depend on the end of an animation. With reduced motion it ends at once.
- Interruptible: reversing a hover or closing a half-open menu continues from the current state.
- Never delay input or move a target the person is about to press.
- Reduced motion shows the final state. It never hides content. Parallax, scrubbed scenes and pinning turn off. A progress indicator that only follows the scroll may stay.
- CSS for simple states; one library for sequences.

## Deliver

The tokens, which primitive each component uses, one page's sequence described in order, and the code for the project's stack. Check it with the CPU slowed down and with reduced motion on.

## Example

```css
.menu {
  transform-origin: top right; /* the corner of its button */
  transition:
    opacity var(--motion-fast) var(--ease-out),
    transform var(--motion-fast) var(--ease-out);
}
.menu[data-state='closed'] {
  opacity: 0;
  transform: scale(0.98);
  visibility: hidden;
  transition:
    opacity var(--motion-instant) var(--ease-in),
    transform var(--motion-instant) var(--ease-in),
    visibility 0s var(--motion-instant);
}
```

It opens in 200 ms from the button, closes in 120 ms, and can be reversed halfway because it is a transition and not a keyframe.
