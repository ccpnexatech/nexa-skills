# Writing for Claude Opus 5.6

*[Português](../pt-BR/opus-5-6.md)*

Sources: [Opus 5.6 prompting guide](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) and [migration guide](https://platform.claude.com/docs/pt-BR/models/opus-5-6/migration-guide) (Portuguese editions), read on 2026-12-23. Check the originals before deciding, because they change.

## What changed in the skills

| Change | Reason |
|---|---|
| No instructions for other assistants | The originals named tools Claude does not have |
| Descriptions up to 1,024 characters and files up to 500 lines | Fits the skill description limit and saves context; detail lives in `references/` |
| Direct instructions, without repetition or capitals | Repeating a rule does not make it stronger |
| A "Finish" section only in skills that create a whole page | The model keeps visuals simple by default. In single-effect skills, the section made Claude touch the rest of the page, so it was removed |
| Each skill names the one to use instead | Similar skills compete for the same request |
| Reports without a fixed number of items | The model is more concise and may leave points out |

## Visual finish

The guide recommends putting this line in **your request**, not in the system prompt:

```text
Make visuals look better.
```

The page skills already include it, but the guide only measured its effect in the user message. If the result is too plain, repeat it in your request. It costs about 15 to 40% more output tokens and a longer wait.

## How it was validated

On 2026-12-23, with Claude Opus 5.6:

- **Choosing the skill:** 104 requests in Portuguese, 10 of them with no fitting skill. The model saw only names and descriptions, not the answers. In the first round it got all 84 requests right and pointed out similar descriptions. After the fix, another evaluator got right the 20 most ambiguous ones, written for those doubts. The 84 were not repeated with the new descriptions.
- **Content:** a second complete reading, by an evaluator that did not write the skills. It found 22 defects, all fixed. The motion ones were tested again in Chromium, at the top, middle and end of the page. Safari and Firefox were not tested.
- **Examples of the four project skills:** placed inside the templates, they passed each full check.

The test measures the choice, not the quality of what Claude does next. To repeat it, ask Claude to choose a skill for each request in [`evals/triggers.json`](../../evals/triggers.json) without seeing the second column, save `[{ "n": 1, "pick": "gsap" }]` and run:

```bash
node scripts/score-triggers.mjs answers.json
```

## Left out on purpose

The guide has other ready-made texts, each with a side effect. Use them only if you see the problem:

- **Fewer confirmation requests:** makes the model slightly less faithful to some instructions.
- **Progress updates:** about 10% more output tokens.
- **More complete written work:** answers 25 to 35% longer in the legal and research tests.

## If you call the API

- Remove `temperature`, `top_p`, `top_k`, `budget_tokens`, disabled thinking, prefill and forced tool choice. They return error 400.
- Set `output_config.effort`. The default is `medium`.
- Thinking counts toward `max_tokens`. A low limit cuts the answer.
- Handle `stop_reason: "refusal"`, and read blocks by type, not by position.
- Send earlier turns back unchanged, with their thinking blocks.
- Keep the model in an environment variable and follow the [retirements](https://platform.claude.com/docs/en/about-claude/model-deprecations).
