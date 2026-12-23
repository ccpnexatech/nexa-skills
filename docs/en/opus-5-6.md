# Writing for Claude Opus 5.6

*[Português](../pt-BR/opus-5-6.md)*

Sources: [Opus 5.6 prompting guide](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) and [migration guide](https://platform.claude.com/docs/pt-BR/models/opus-5-6/migration-guide) (Portuguese editions), read on 2026-12-23. Check the originals before deciding, because they change.

## What changed in the skills

| Change | Reason |
|---|---|
| No instructions for other assistants | The originals named tools Claude does not have |
| Descriptions up to 1,024 characters and files up to 500 lines | Fits the skill description limit and saves context; detail lives in `references/` |
| Direct instructions, without repetition or capitals | Repeating a rule does not make it stronger |
| A "Finish" section in visual skills | The model keeps visuals simple by default |
| Reports without a fixed number of items | The model is more concise and may leave points out |

## Visual finish

The guide recommends putting this line in **your request**, not in the system prompt:

```text
Make visuals look better.
```

The visual skills already include it, but the guide only measured its effect in the user message. If the result is too plain, repeat it in your request. It costs about 15 to 40% more output tokens and a longer wait.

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
