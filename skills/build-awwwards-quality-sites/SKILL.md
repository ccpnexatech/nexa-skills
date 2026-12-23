---
name: build-awwwards-quality-sites
description: "Art-direct and build an ambitious marketing, portfolio or editorial site, from concept and assets to motion and validation. Use when someone asks for a site that is premium, cinematic, memorable or \"nível Awwwards\"."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/build-awwwards-quality-sites
  category: page
  templates: web-nextjs
---

# Ambitious sites

The bar is a site with one idea that image, type, layout and motion all serve. "Awwwards quality" is a target, never a claim of an award.

## 1. Direction before code

Write half a page and show it early:

- the idea in one sentence, tied to this subject and to nothing else;
- the opening moment: what is on screen in the first second, and what the visitor can do;
- type pairing, palette, image treatment, layout principle;
- the page as a sequence, with one peak and quiet parts around it;
- the motion idea, and where the page stays still.

If the idea fits another company unchanged, look again. References give principles such as pacing, contrast and scale. Do not reuse their layout, copy or assets.

## 2. Assets

- Use the client's real photos, product and words first. Then licensed or generated images, with the source noted.
- Never present generated people as staff or customers, and never invent logos, awards or testimonials.
- Plan crops for phone and desktop, set dimensions, and provide alt text.

## 3. Build

1. The complete page in semantic HTML with final type and layout. It must already be good without motion.
2. Phone layout, designed and not only stacked.
3. Motion: one library and at most one smooth-scroll engine. See `cinematic-gsap-lenis-motion-system`.
4. 3D or shaders only when the idea needs them. See `threejs`.
5. States for navigation, forms, focus, errors and slow loading.

The hero message and action are readable and usable before any intro ends.

## 4. Quality bar

- The first screen would be recognized without its logo.
- Type has a clear largest and smallest role, and headings break well at every width.
- Each section has its own composition, yet clearly belongs to the same site.
- Apply `no-ai-design-slop` before calling it done.

## Example

For a small coffee roaster:

- **Fits anyone:** "a dark, cinematic site with smooth scroll and grain".
- **Fits only them:** "the page is one roast. Scrolling is time: the background goes from green bean to dark brown across 11 minutes, and each section opens at the minute it belongs to. The first crack is the peak; the shop is quiet."

The second decides palette, order, motion and where to stay still. Without motion, the same page is a list of minutes with photos.

## 5. Validate

- Production build passes and the console is clean.
- Largest paint under 2.5 s and layout shift under 0.1 on a throttled phone profile.
- Works by keyboard, by touch, with reduced motion, without WebGL and without JavaScript for the main content.
- No placeholder text, unlicensed file or unsupported claim remains.

Report the idea, the asset sources, what you measured, and what is still open.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
