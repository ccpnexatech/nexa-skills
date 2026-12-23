---
name: threejs
description: "Set up, build or debug a Three.js scene on the web: renderer, camera, lights, models, controls, resize, performance and cleanup. Use for product viewers, interactive 3D and \"a cena 3D está preta ou travando\". For one decorative object in a hero use webgl-3d-object, and for a scene behind text use light-threejs-backgrounds."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/threejs
  category: three-d
  templates: web-nextjs
---

# Three.js

Use it when real depth matters. For a flat ambient effect, CSS or a small shader costs less.

## Base

```js
import * as THREE from 'three'

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
  camera.position.set(0, 0, 5)

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const timer = new THREE.Timer()
  let onScreen = false
  const update = []

  const draw = () => {
    timer.update()
    const delta = Math.min(timer.getDelta(), 1 / 30)
    for (const step of update) step(delta)
    renderer.render(scene, camera)
  }
  const sync = () => {
    const run = onScreen && !document.hidden && !motion.matches
    renderer.setAnimationLoop(run ? draw : null)
    if (!run) renderer.render(scene, camera)
  }

  const resizer = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  })
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  resizer.observe(canvas)
  visibility.observe(canvas)
  document.addEventListener('visibilitychange', sync)
  motion.addEventListener('change', sync)

  const dispose = () => {
    renderer.setAnimationLoop(null)
    resizer.disconnect()
    visibility.disconnect()
    document.removeEventListener('visibilitychange', sync)
    motion.removeEventListener('change', sync)
    scene.traverse((object) => {
      object.geometry?.dispose()
      for (const material of [object.material].flat().filter(Boolean)) {
        for (const value of Object.values(material)) if (value?.isTexture) value.dispose()
        material.dispose()
      }
    })
    scene.environment?.dispose()
    renderer.dispose()
  }
  const render = () => renderer.render(scene, camera)
  return { scene, camera, renderer, update, render, dispose }
}
```

Size the canvas with CSS. The loop runs only while the canvas is visible, and reduced motion gets a still frame. With the loop off, call `render()` after a model loads and on the `change` event of the controls: reduced motion stops what moves by itself, not what the person moves.

## When it looks wrong

| Symptom | Check |
|---|---|
| Black object | No light with a standard material; metal without an environment map |
| Nothing visible | Camera inside the object, near and far planes, zero-height canvas |
| Washed out or dark textures | Color textures need `colorSpace = THREE.SRGBColorSpace`; data maps do not |
| Stretched | Aspect not updated on resize |
| Flickering surfaces | Two faces at the same depth, or a near plane that is too small |
| Slows after navigation | Missing dispose |

## Performance

Look at `renderer.info` before optimizing. Then: fewer draw calls (`InstancedMesh`, merged geometry), compressed models and textures (Meshopt or Draco, KTX2), one shadow light with a tight frustum, and a lower pixel ratio on phones.

## Around the canvas

Give a decorative canvas `aria-hidden="true"`. Give a meaningful one a text alternative and real buttons for its controls. Handle `webglcontextlost`, and show a static image when WebGL is unavailable.
