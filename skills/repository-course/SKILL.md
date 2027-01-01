---
name: repository-course
description: "Write a 101 course inside a repository: the idea, people, scope, brand, screens, use cases, code, compliance and release, with exercises. Use when newcomers, students or clients need to understand a whole product (\"cria um curso do projeto\", \"guia 101\", \"explica tudo do zero\"). For the record of how it was built, use create-project-history. For a tour over the screen, use guided-tour."
license: MIT
metadata:
  category: deliver
  templates: web-nextjs mobile-expo backend-nestjs backend-laravel
---

# Course in the repository

A reference answers who already knows what to look for. A course takes someone who knows nothing to the point of deciding, presenting or changing something.

## Plan

1. Name the readers and what each should be able to **do** at the end: present, organize, draw, code.
2. Give each reader a short path. Nobody needs every lesson.
3. One lesson, one question, up to ten minutes. Lessons that need code come last.
4. Use the words of the product, with a small glossary.

A path that works: idea, people, scope, brand, screens, use cases, how ideas are made, inside, run and change, compliance, release, final project.

## Lesson

- Start with the situation, not with the definition.
- One picture or diagram when it replaces a paragraph.
- Decisions as a pair: what was gained and what it cost, with a link to the record.
- One exercise about **judging**, not remembering. The answer stays closed in `<details>`.
- Links to the previous and next lesson.

## Separate what is true

| Kind | How to write it |
|---|---|
| Measured | number, where it was measured, date |
| Happened | how it appeared, cause, fix, lesson |
| Invented to teach | "invented example", next to it and not in a footnote |
| Not done yet | said in the first page, with how to do it |

Real cases come from the project: faults found, decisions reversed, tests that caught something. Without customers, there is no customer story. Personas are characters, never "interviews".

Scope includes what stays out, and stakeholders include who is affected without using the product. Compliance says what is done, what depends on the person, and that it is not legal advice.

## Keep it alive

- The course links to the reference and does not copy it.
- Numbers in one table, with the date. Pictures have one folder and the version they came from.
- Old pictures and texts that contradict the course are updated or removed in the same change.

## Example

Weak: "The system uses signed tokens for offline validation."

Better:

> The signature works like a seal. The server closes it, and any phone of the team can check if it is real, but cannot make one. The cost: two gates without network only find a repeated ticket later.
>
> **Exercise:** two gates read the same ticket at 7:02 and 7:05, both offline. What does each one show?

## Check

1. Every link and picture opens, and every command in the text runs in a clean clone.
2. Ask someone outside the project to explain the product after two lessons.
3. Search the text for numbers and names. Does each one have a source or the label "invented"?
4. Look for private data, private paths and secrets in the pictures too.
