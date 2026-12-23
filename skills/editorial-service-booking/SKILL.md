---
name: editorial-service-booking
description: "Design a site for an appointment-based service such as a salon, barber, spa, studio or clinic, with calm editorial pages and a reliable booking flow. Use for \"site com agendamento\" and treatment menus."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/editorial-service-booking
  category: page
  templates: web-nextjs
---

# Service booking

Browsing feels like a quiet lookbook. Booking feels like a dependable form.

## Pages

- **Opening:** one strong photo of the place or the work, one short sentence, one booking action.
- **Services:** name, what happens, duration, price and booking link, readable without hover.
- **People and place:** real professionals, real space, qualifications that can be checked.
- **Location:** address, hours, contact, accessibility, parking or transit.
- **Proof:** real results or reviews with permission. Otherwise omit it.

Look: photography leads, generous space, thin rules, one expressive typeface with a plain companion, one muted accent for selection and status. Take the palette from the place itself.

Mark any missing service, price, person or review as a placeholder and list it in your reply.

## Booking flow

Service, professional (with "no preference"), time, details, confirmation. The choices so far stay visible at every step.

- The server decides availability. Say "booked" only after it confirms.
- Between choosing and confirming, someone else can take the slot. Keep everything typed and offer the nearest free times.
- Show the business's timezone when the visitor's differs.
- Use native inputs with the right keyboard and autocomplete. Ask only for what the appointment needs.
- Back keeps the selections.
- Prevent double submission in the interface and on the server.
- The confirmation includes date, address, a calendar file, and how to change or cancel.

Design these states: loading, no times available, slot taken, invalid field, payment failed, offline, success, rescheduled, cancelled. Move focus to the first error and announce it.

For clinics, collect health details only when needed, over a secure channel, and never put them in URLs or analytics.

## Example

When the time is taken between choosing and confirming, the visitor reads:

> Someone booked 14:30 a moment ago. Your details are saved. The closest free times are 14:00 and 15:30.

The two times are buttons, name and phone stay filled in, and focus moves to the message. "Error 409, try again" loses the client.

## Check

Complete a booking on a phone with one hand, then only with a keyboard. Force a taken slot and a server error. Confirm nothing typed is lost.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
