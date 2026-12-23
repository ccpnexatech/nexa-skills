---
name: container-lines
description: "Draw thin vertical guide lines on the content container's edges, with small corner squares, for a structured editorial or technical layout. Use for \"linhas de grade\", measured frames and visible containers."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/container-lines
---

# Container lines

The lines belong to the container itself, so they cannot drift from the content.

```css
:root {
  --container: 1120px;
  --gutter: clamp(20px, 4vw, 48px);
  --line: color-mix(in srgb, currentColor 14%, transparent);
  --mark: color-mix(in srgb, currentColor 32%, transparent);
}

.frame {
  position: relative;
  width: min(100% - 2 * var(--gutter), var(--container));
  margin-inline: auto;
  border-inline: 1px solid var(--line);
}

.frame > section {
  position: relative;
  padding: clamp(48px, 8vw, 112px) clamp(16px, 3vw, 40px);
  border-top: 1px solid var(--line);
}

/* corner squares where the section line meets the frame */
.frame > section::before,
.frame > section::after {
  content: '';
  position: absolute;
  top: -3.5px;
  width: 6px;
  height: 6px;
  background: var(--mark);
}

.frame > section::before { left: -3.5px; }
.frame > section::after { right: -3.5px; }
```

Avoid placing lines with `100vw`: it includes the scrollbar, so they land a few pixels off the content on desktop.

## Rules

- Page and major sections only. Nested components with their own guides turn structure into noise.
- Lines at 10 to 18% of the text color, squares at 4 to 8 px.
- For a full-bleed section, let its background run past the frame and keep the lines visible above it.
- On phones, keep the padding between line and text, or drop the lines.

## Check

At 360, 768 and 1440 px: lines meet the content edge exactly, squares sit on real intersections, and there is no horizontal scroll.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
