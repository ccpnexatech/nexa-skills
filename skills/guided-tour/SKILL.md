---
name: guided-tour
description: "Create or change the step by step that explains a screen of a system over the real screen (\"passo a passo da ferramenta\", \"tour guiado\", \"onboarding\", \"primeiro acesso\", product tour, coach marks). Use when new people need to learn where things are. Not for a manual, a landing page or a form split in steps."
license: MIT
metadata:
  category: build
  templates: web-nextjs
---

# Guided tour

A tour shows the real screen, lights one element and says one thing about it. It teaches where the work starts. It does not repair a confusing screen: if a step has to explain what a button means, change the label first.

## When it is worth it

- A system someone uses for work, with screens that are not obvious on the first day.
- A screen that changed a lot.

Leave it out of public pages, of forms with a single path and of screens with one action.

## What goes in

1. One tour for each screen, opened from the screen it explains. Never a long tour across the whole system.
2. Two to six steps, in the order of the work: what needs the person now, how to find things, the main action, what is rare.
3. Each step has a title of up to 6 words and at most two sentences. Say what the person gets, not what the element is: "Find it in seconds", and not "Search field".
4. Steps by role. Who cannot do something never reads about it. When the element is not on the screen, the step is left out.

## How it behaves

| Rule | Why |
|---|---|
| Opens by itself once for each screen, about a second after the content | The person sees the screen before the explanation |
| Never over something the person has opened | It would interrupt the work |
| "Skip" from the first step, and Esc closes | Skipping counts as seen |
| A fixed "?" button opens it again | Nobody learns everything on the first day |
| What was seen is kept in the account, or in a cookie when there are no accounts | It does not repeat on another device |
| The arrow keys move, the focus stays in the card and returns at the end | Works without a mouse |
| The element comes into view, and the card never covers it when there is room | One look finds both |
| Only opacity and transform are animated, and reduced motion is respected | Smooth on a simple phone |

## In the web template

The component is ready in `src/shared/tour`. A new tour is three things:

1. `data-tour="search"` on the element, in the component that draws it.
2. A line in `src/system/tours.ts`, with the id, the path and the steps in order.
3. Two sentences for each step in the three files of `locales/`: `tour.<id>.<step>` and the same key with `.text`.

`tours.test.ts` fails when an element or a sentence is missing, so a change in the screen cannot leave a step pointing at nothing.

```ts
{ id: 'orders', path: '/orders', steps: ['tabs', 'search', 'new-order'] },
{ id: 'order-detail', path: '/orders/*', steps: ['next-step', 'history'] },
```

```json
"tour.orders.search": "Find it in seconds",
"tour.orders.search.text": "Write the code, the customer or the device and press Enter."
```

The first path that fits is used, so the exact one comes before the one with `*`. The id is saved for each person: change it only when the screen changed enough for everyone to see it again.

With accounts, replace the cookie of `readSeenTours` and `rememberTour` by a list in the user, and filter `PLANS` by role in `toursOf`.

## In an app

The Expo template does not have this component yet. On a phone screen, prefer to teach at the moment of use:

- one sentence beside the gesture, the first time the list has something to swipe
- an empty state that says how to start
- at most three steps over the screen, only for a gesture that cannot be guessed

Keep the same rules: skip always in sight, seen only once, and the same action possible by touch.

## In another project

Without the template, use a native `<dialog>` with a transparent background for the focus, one element with a very large shadow for the light, and the position from `getBoundingClientRect()`, measured again on scroll and resize. Avoid a library for this: it brings its own look and weight for about 200 lines.

## Example

Request: "o pessoal novo não entende a tela de pedidos, cria um passo a passo".

1. Read the screen and list the work in order: see what is late, find an order, open a new one.
2. Notice that the button said only "+". Change the label to "New order" before explaining it.
3. Add three steps, the marks in the elements and the sentences in three languages.
4. Report: "The orders screen opens a tour with 3 steps on the first visit. The '?' button at the top opens it again. The attendant sees 3 steps and the technician sees 2, because only the attendant opens orders."

## Check

- Open the screen as each role, on a computer and at 390 px, in the light and in the dark.
- Go through it only with the keyboard: arrows, Tab and Esc.
- Reload: it does not open again. Press "?": it does.
- Read the steps in the longest language. The card still fits.
- Report what you could not open.
