---
name: light-threejs-backgrounds
description: "Build a Three.js scene behind a landing page's text, with depth, directional light and gentle pointer parallax, while the text stays readable. Use for cinematic 3D page backgrounds (\"fundo 3D\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/light-threejs-backgrounds
---

# Readable Three.js backgrounds

Compose from the text outward. The scene exists to support it.

## 1. Reserve the text area

Lay out the real HTML headline, copy and actions at phone and desktop widths first. Typical start: a copy column of about 44% on the left; on phones, copy on top and the subject below.

```css
.hero { position: relative; isolation: isolate; }
.hero canvas { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; pointer-events: none; }
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    to right,
    rgb(var(--paper) / 0.94),
    rgb(var(--paper) / 0.86) 28%,
    rgb(var(--paper) / 0.3) 65%,
    transparent
  );
}
```

`--paper` holds channels, for example `250 249 246`. The gradient, not luck, keeps contrast while the scene moves. Turn it vertical when the copy stacks.

Set a matching still image as the hero background so the page is complete before, or without, WebGL.

## 2. Build depth

Three planes are enough: dark foreground shapes at the far side from the text, a middle layer that shows parallax, and pale distant shapes. Fog in the background color joins them. Use instancing for repeated parts.

## 3. Light

A warm light from behind the subject, a cool weak fill, and the brightest area away from thin text. Bake or freeze shadows when nothing moves.

## 4. Move quietly

```js
// pointer.x and pointer.y go from -1 to 1
const ease = 1 - Math.exp(-3 * delta)
camera.position.x += (base.x + pointer.x * 0.6 - camera.position.x) * ease
camera.position.y += (base.y - pointer.y * 0.25 - camera.position.y) * ease
camera.lookAt(target)
```

The exponential form gives the same motion at 60 and 120 Hz. Listen on the hero, not on the canvas. The text never moves with the camera. Touch and reduced motion get a composed still.

## Check the worst frame

Move the camera to both extremes and measure contrast over the whole text box: at least 4.5:1 for body and 3:1 for large text. Strengthen the gradient, not a text shadow, when it fails. Then check phones, the still fallback with WebGL disabled, and scrolling smoothness.

Use `createScene` from the `threejs` skill for lifecycle and cleanup.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
