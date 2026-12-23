# AGENTS.md

Skills for Claude and project templates. Public repository: no secrets, client names, employer code or private paths.

- `skills/<name>/SKILL.md`: one skill per folder. Long material goes in `references/` and is linked from `SKILL.md`.
- `templates/<name>/`: complete projects, each with its own `AGENTS.md` and check command.
- `design-system/`: themes, icons, languages and the Tailwind preset. Change it here, then run `node scripts/sync-design-system.mjs`. Never edit the copies in `templates/*/src/design`, `messages.ts` or `lang/`.
- `docs/catalog.json`: the categories and a sample request for each skill. `node scripts/build-catalog.mjs` writes `docs/*/skills.md` and the README tables from it.
- `evals/triggers.json`: requests and the skill each one should load. See `docs/en/opus-5-6.md`.
- `scripts/`: `validate-skills.mjs`, `build-catalog.mjs`, `score-triggers.mjs`, `sync-design-system.mjs` and `new-project.mjs`, without dependencies.
- `docs/pt-BR` and `docs/en`: same content. Change both.

## Writing a skill

- Folder name equals `name`. The description says what it does and when to use it, in up to 1,024 characters.
- Up to 500 lines. State the result, the constraints and the checks. Skip what the model already knows.
- Plain wording: capital letters and repeated warnings do not make a rule stronger.
- No product-specific tools unless the skill is about that product.
- In `metadata`, `category` is a key of `docs/catalog.json`, and `templates` lists the templates that install the skill, or `none`.
- When a similar skill exists, the description says when to use that one.
- Include an example: working code, or a weak and a better answer side by side. Label invented numbers.
- Run the code you include. Cover reduced motion, keyboard and cleanup.
- If it adapts someone's work, keep `adapted-from` in the metadata and a row in `ATTRIBUTION.md`.

## Before finishing

`node scripts/validate-skills.mjs`, `node scripts/build-catalog.mjs --check` and `node scripts/sync-design-system.mjs --check`, plus the check command of every template you touched.
