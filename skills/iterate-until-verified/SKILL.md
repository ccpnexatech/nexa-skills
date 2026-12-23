---
name: iterate-until-verified
description: "Carry a substantial task through explicit pass or fail checks until every one passes or a real blocker is found. Use when the user asks to keep going until done, verify thoroughly, or \"só para quando estiver pronto\"."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/codex/iterate-until-verified
  category: review
  templates: web-nextjs mobile-expo backend-nestjs backend-laravel
---

# Iterate until verified

Keep the task as the user wrote it. Strengthen how it gets done.

## 1. Fix the contract

Write down the outcome, the constraints, what may not be touched, and the definition of done. Use the user's words. Do not add requirements or relax any.

## 2. Turn ambition into gates

"Professional" or "perfect" becomes something that can fail:

| Gate | How it is checked | Passes when |
|---|---|---|
| Correct totals | Recompute from the raw file | Difference is zero |
| Usable on a phone | Open at 390 px and complete the flow | No overflow, flow completes |

Choose only gates this task needs. Prefer yes or no over scores.

## 3. Work in slices

Finish a thin end-to-end version, then widen it. Parallelize only independent parts, and keep coupled files with one owner. If you delegate, give each helper the contract and ask for an artifact or evidence, not for confidence.

## 4. Check with the strongest proof available

- Code: tests, types, build, and the behavior in the running program.
- Interfaces: the rendered screens and the real interaction.
- Research: primary sources and recalculated numbers.
- Writing: facts, coverage of the request, and the reader's point of view.
- External actions: read the result back from the destination.

For important work, let someone other than the maker judge it, with the contract, the gates and the artifact, but not the maker's opinion.

## 5. Loop

Record pass, fail or blocked for each gate with its evidence. Fix the smallest cause, run that gate again and any it could have affected. The same fix failing twice means the diagnosis is wrong: go back to the evidence.

Treat notes, earlier plans and other agents' warnings as things to check, not as rules. Rules and approvals set by the user or the project still hold.

## 6. Stop honestly

Finish when every gate passes. Stop as blocked when one depends on access, input or a decision you do not have, and name the smallest thing that would unblock it. Never weaken a gate to call it done.

Report the result, the evidence for each gate, and what remains unverified.

## Example

Request: "import the customers and only stop when it is right".

| Gate | Evidence | State |
|---|---|---|
| Every row accounted for | 1,204 in the file: 1,201 in the table and 3 merged, listed in the report | pass |
| No duplicate document | Query found 3 repeated rows, and 0 after merging by date | fail, then pass |
| Accents intact | "São João" read back from the screen | pass |
| Old customers get their invoices | No access to the billing system | blocked: needs a read-only login |

The report says three pass and one is blocked. It does not say "done".
