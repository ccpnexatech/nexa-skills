---
name: workflow-score-to-target
description: "Score work against a clear rubric and improve it in rounds until each item reaches a target. Use when the user asks for a grade or names a bar, such as \"nota de 0 a 10\", \"leva para 8\" or \"what would make this a 9?\"."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/workflow/workflow-score-to-target
  category: review
  templates: web-nextjs mobile-expo
---

# Score to a target

The job is to reach the bar with evidence, not to hand out a number.

## 1. Agree on the bar

State the target, the items being scored, and whether each item or the average must reach it. "Get them to 8" means each. Name what it is compared with: a 7 against what?

## 2. Write the rubric first

Five criteria worth 0 to 2 points each, or the user's own scale. With another number of criteria, convert: points divided by the maximum, times 10. For every criterion, write what earns 0, 1 and 2. Use a measurement where one exists: contrast ratio, load time, error rate, passing tests.

| Total | Meaning |
|---|---|
| 9 to 10 | A specialist finds almost nothing |
| 8 | Polished, small flaws |
| 6 to 7 | Works, with a visible flaw |
| 4 to 5 | The idea is there, the execution gets in the way |
| 0 to 3 | Does not do its job |

## 3. Score from evidence

Use the rendered page, the recording, the test result. Not the code alone, and not memory. Score the starting point before changing anything.

The maker tends to grade kindly. When the result matters and a separate reviewer is available, give it the rubric and the artifact, without your scores or your hopes. Otherwise say that you scored your own work.

Do not round up to reach the bar.

## 4. Improve

Fix the lowest item's costliest criterion, capture again, and score with the same rubric. Check that gains did not break performance, accessibility or another item.

Stop when every item meets the bar, or when something outside the task blocks it: a missing asset, a product decision, a budget. Two rounds without progress mean changing the approach or reporting the limit.

## 5. Report

The result first, then a table with item, before, after and what changed. Say who scored, from what evidence, which criteria were measured and which are judgment, and anything still below the bar.

## Example

A row of the rubric that two people would score the same way:

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Main action | Cannot be found in 5 seconds | Found, but another element is stronger | First or second thing seen |

"Looks modern: 0 to 2" is not a criterion, because nobody can disagree with it using evidence.
