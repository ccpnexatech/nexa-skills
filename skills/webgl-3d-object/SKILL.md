---
name: webgl-3d-object
description: "Create one lit 3D object for a hero or feature block, with real geometry, physical material, key and rim light, soft shadow and slow motion. Use for \"objeto 3D no hero\". Needs the scene base from the threejs skill."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/webgl-3d-object
---

# 3D hero object

Start from `createScene` in the `threejs` skill, which handles size, visibility, reduced motion and cleanup. This skill adds the object and its light.

```js
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export function addHeroObject({ scene, renderer, update }, color = 0x8aa4ff) {
  renderer.shadowMap.enabled = true

  const generator = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  scene.environment = generator.fromScene(room, 0.04).texture
  scene.environmentIntensity = 0.45
  room.dispose()
  generator.dispose()

  const object = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 1),
    new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.34, flatShading: true }),
  )
  object.castShadow = true

  const key = new THREE.DirectionalLight(0xffffff, 2.4)
  key.position.set(3.4, 4.2, 4.8)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  const rim = new THREE.DirectionalLight(0x7dd3fc, 1.2)
  rim.position.set(-4.2, 1.2, -2.8)

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.ShadowMaterial({ opacity: 0.18 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -1.7
  floor.receiveShadow = true

  scene.add(object, key, rim, floor)

  let time = 0
  update.push((delta) => {
    time += delta
    object.rotation.y += delta * 0.28
    object.rotation.x = Math.sin(time * 0.45) * 0.08
    object.position.y = Math.sin(time * 0.8) * 0.06
  })
  return object
}
```

## Materials

| Look | metalness | roughness |
|---|---|---|
| Polished metal | 0.9 to 1 | 0.15 to 0.35 |
| Soft ceramic | 0 | 0.4 to 0.6 |
| Matte plastic | 0 | 0.6 to 0.8 |

Metal is mostly reflection: without an environment map it renders nearly black.

## Direction

- Choose a shape that means something for the product. A default icosahedron is a placeholder; replace it with a model or a custom geometry before shipping.
- One strong key light, a weak fill, and a rim that separates the edge from the background.
- Slow motion: one turn in about 20 seconds. The object never competes with the headline.
- Compose the still frame first. It is what people with reduced motion see.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
