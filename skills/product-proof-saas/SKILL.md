---
name: product-proof-saas
description: "Design a SaaS or AI product page where a real workflow or working demo is the main proof, from hero to pricing and FAQ. Use when the product should explain itself on screen (\"mostrar o produto funcionando\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/product-proof-saas
  category: page
  templates: web-nextjs
---

# Product as proof

Show the mechanism before making a claim. The interface is the evidence.

## Story

1. The friction, in one sentence the audience would say.
2. One complete outcome in the hero: input, what the product does, result.
3. How it works, including the moment where a person reviews or approves.
4. Capabilities, grouped by what each audience is trying to do.
5. Limits, price and objections in one continuous path.

## The demo

Use, in order of preference: the live product, a deterministic replay of a real session, or a screenshot sequence. Label a replay or sample ("Sample workflow"). Never fake speed, output quality, customers or numbers.

Model it as explicit states, for example `empty → input → processing → draft → approved`, plus `error`. Then:

- the visitor can pause, replay and jump between steps;
- the whole sequence is available as text;
- without JavaScript or with reduced motion, the finished state and the steps are shown;
- labels match the real product word for word.

If the demo calls a real service, design quota, moderation, network failure, cancel and retry too.

## Look

Start from the product's own visual language. The product panel can be denser than the marketing text around it. Reserve one signal color for state: active, progress, selection. Skip sparkles, orbs and typing effects that only say "AI".

## Pricing and FAQ

Limits and usage units in plain words, comparable across plans, with unclear terms linked to their answer.

## Example

For a tool that turns meeting audio into tasks, the hero shows one complete outcome:

1. A 40-second clip of a meeting, with a play button and its transcript.
2. Three tasks appear, each linked to the sentence it came from.
3. One has the wrong owner. The person corrects it and approves.

Labeled "Sample meeting". The correction in step 3 convinces more than a perfect result, because it shows what happens when the product is wrong.

## Check

A new visitor can say what the product does after the hero, the demo works by keyboard and on a phone, and every number, logo and output is real or labeled.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
