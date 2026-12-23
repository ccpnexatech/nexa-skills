---
name: audit-verify-explain
description: "Check whether a change, fix or claim is true, with direct evidence, and explain it in simple words for someone who is not technical. Use for \"isso funciona mesmo?\", \"explica o que mudou\" and plain-language summaries of test results."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/codex/audit-verify-explain-grade-5
  category: review
  templates: web-nextjs mobile-expo backend-nestjs backend-laravel
---

# Audit, verify, explain

## 1. Find what is being claimed

Read the actual diff, file, log or document. Separate what someone says changed from what changed. Look for the case the claim does not mention.

## 2. Verify

Use the strongest proof you can reach, in this order: run the real thing, run its tests or build, read logs and outputs, read the code. Label anything you concluded without running as a conclusion, not a fact.

- "Faster" needs a before and an after.
- "Fixed" needs the original problem reproduced, then gone.
- "Everything works" needs everything tested. Usually the honest sentence is "the parts I checked work".

If a check fails or cannot run, say what that means for the reader.

## 3. Explain

Write for a smart person who has never seen this subject.

- The answer first: yes, no, or partly.
- Then what changed, why it matters to them, how you checked, and what is still unproven.
- Short sentences and everyday words. Explain a technical term the first time, or leave it out.
- One comparison only if it makes the idea clearer.
- Simple words must not hide a risk. Say the caveat plainly.

| Term | Plain words |
|---|---|
| Cache | A saved answer, so the system does not have to ask again |
| Regression | Something that used to work and broke |
| Deploy | Putting the new version where people use it |

A small question gets a short paragraph, without headings. Add the command, file or number that proves the point only where the reader could use it.

## Example

Question: "the developer says login is fixed. Is it?"

> **Partly.** With the right password, login works again: I tried it three times. With a wrong password the screen still freezes, which was the other half of the complaint. I tested in Chrome on a computer, not on a phone. Next step: ask for the wrong password case to be fixed before telling customers.
