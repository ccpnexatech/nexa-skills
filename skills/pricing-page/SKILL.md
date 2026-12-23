---
name: pricing-page
description: "Design or rewrite a pricing page: plans, limits, comparison, FAQ, copy and states. Use for SaaS or service pricing, plan tables and upgrade decisions (\"página de preços\", \"tabela de planos\")."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/pricing-page
  category: page
  templates: web-nextjs
---

# Pricing page

The job is to help someone choose without surprises, not just to show numbers.

## Find out

Plans and prices, the unit you charge for (seat, usage, project), the limits that make people upgrade, trial or refund terms, and the most common objections. Prices and limits must come from the user or the product. Never make them up.

## Choose the layout

| Pricing | Layout |
|---|---|
| Natural tiers | Two or three plans side by side |
| Scales with usage | Calculator with a sensible starting value and visible math |
| Different audiences | Choose the audience first, then the plan |
| Self-serve and sales | Plans plus an enterprise block that answers security and procurement |

## Plans

- For each: who it is for, price, billing period, the limits that matter, one action.
- Highlight a plan only if you can say whom it suits. "Most popular" must be true.
- Show the annual total as well as the monthly equivalent, and taxes when they apply.
- Say what happens at the limit: block, overage price or automatic upgrade.
- Keep button verbs parallel across plans.

The comparison table groups features by the question they answer and marks what changes between tiers. Use a real `<table>` with row and column headers. On phones, let people compare plan by plan instead of scrolling sideways.

## FAQ

Cover cancellation, refund, changing plans, limits, what counts as a seat or unit, invoices and data. Link ambiguous terms in the table to their answer.

## Example

| | Text on the plan |
|---|---|
| Weak | "Pro. For growing teams. R$ 49. Most popular" |
| Better | "Pro. For clinics with 2 to 5 professionals. R$ 49 per month per clinic, or R$ 490 per year (R$ 98 less). Up to 500 bookings a month; above that, new bookings still enter and we warn you to change plan" |

Prices here are only an example. The better one answers for whom, per what, how much a year and what happens at the limit.

## Check

- Monthly and annual switch works by keyboard, updates every price and announces the change.
- Totals match what checkout charges.
- Loading, disabled, error and "current plan" states exist where the page is connected to billing.
- Title and description name the product and the starting price, if there is one.

## Finish

Make visuals look better. Once it works, open the rendered result and do one more pass on type, spacing, color, composition and states. Skip this pass for small edits, or when the user wants something quick.
