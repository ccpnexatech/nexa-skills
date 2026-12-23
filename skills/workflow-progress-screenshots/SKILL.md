---
name: workflow-progress-screenshots
description: "Show real screenshots while doing visual work: before, key moment and result, each checked before sending. Use for any task with a visible result, and when the user asks for \"prints\", \"screenshots\" or \"me mostra\"."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/workflow/workflow-progress-screenshots
  category: deliver
  templates: web-nextjs mobile-expo
---

# Progress screenshots

People judge visual work by looking. A described screenshot, or a path in a sentence, is not a screenshot: send the image.

## When

After each meaningful step: first working version, big fix, final result. One small batch per step, not one per save. For a change, use the same width, state and scroll position before and after.

## Capture

With Playwright:

```js
import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('pageerror', (error) => errors.push(error.message))
await page.goto(process.argv[2], { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'after-desktop.png' })
await page.setViewportSize({ width: 390, height: 844 })
await page.screenshot({ path: 'after-phone.png' })
await browser.close()
if (errors.length) console.error(errors)
```

- WebGL and animated pages need a settled moment. Wait for a ready signal from the page, not for a guessed time.
- For motion, send a strip of three to five frames.
- Full-page captures often miss content revealed on scroll. Scroll through first, or capture by section.
- Keep captures in a folder ignored by Git.

## Look before sending

Open every image. Capture again if fonts or images are missing, a loading state or tooltip is in the way, it is the wrong screen, or it shows private data. If the picture does not prove the caption, it is not evidence.

## Caption

One line: what changed and what the image shows. Name the conditions honestly: "phone-size viewport in a desktop browser" is not a device test. If something could not be captured, say so.
