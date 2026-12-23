---
name: beautiful-shadows
description: "Apply layered neutral shadows as reusable tokens for cards, popovers and hero media. Use when default shadows look heavy or generic (\"sombra mais bonita\", \"elevação\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/beautiful-shadows
---

# Layered shadows

Several faint shadows with growing distance look like light. One large dark shadow looks like a smudge.

```css
:root {
  --shadow-sm:
    0 0 0 1px rgb(25 28 33 / 0.08),
    0 1px 0 rgb(25 28 33 / 0.02),
    0 2px 3px -1px rgb(0 0 0 / 0.1);
  --shadow-md:
    0 0 0 1px rgb(0 0 0 / 0.06),
    0 1px 1px -0.5px rgb(0 0 0 / 0.06),
    0 3px 3px -1.5px rgb(0 0 0 / 0.06),
    0 6px 6px -3px rgb(0 0 0 / 0.06),
    0 12px 12px -6px rgb(0 0 0 / 0.06),
    0 24px 24px -12px rgb(0 0 0 / 0.06);
  --shadow-lg:
    0 3px 2px rgb(0 0 0 / 0.03),
    0 7px 5px rgb(0 0 0 / 0.04),
    0 13px 10px rgb(0 0 0 / 0.05),
    0 22px 18px rgb(0 0 0 / 0.06),
    0 42px 33px rgb(0 0 0 / 0.07),
    0 100px 80px rgb(0 0 0 / 0.1);
}
```

With Tailwind 4, define them inside `@theme` and use `shadow-sm`, `shadow-md`, `shadow-lg`.

| Token | Use |
|---|---|
| `sm` | controls, compact cards |
| `md` | popovers, menus, raised panels |
| `lg` | dialogs, one hero image |

## Rules

- The first layer of `sm` and `md` is a hairline edge. Do not add a border on top of it.
- One light direction for the page. One elevation per state.
- Not every card needs a shadow. If everything floats, nothing does.
- Dark themes: shadows almost disappear, so show elevation with a lighter surface and a 1 px light inner edge.
- Do not animate `box-shadow` on long lists. Fade the opacity of a pseudo-element that already has the larger shadow.
- In forced-colors mode shadows are removed. Controls still need a visible boundary there.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
