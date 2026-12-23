# AGENTS.md

NestJS 12, TypeScript, Zod, Vitest, dependency-cruiser, Biome. Check everything with `npm run check`.

```
src/<module>/domain/          entities, use cases, ports, exceptions
src/<module>/infrastructure/  HTTP and repositories
src/<module>/<module>.module.ts  chooses the implementations
src/shared/                   clock, base error, filter and validation
```

## Rules

- `domain` imports only its own domain and `shared/domain`: no framework, Node API or other module.
- One use case per class with `execute()`. A use case does not call another.
- The module is the only place that chooses implementations. Use `@Inject(Token)` in controllers.
- Time comes from `Clock`. Broken rules throw a `DomainError` with a stable code.
- Every body goes through `ZodBodyPipe`.
- No `any`, no empty `catch`, no disabled rule to make the check pass.
- Every error leaves as `{ error: { code, message } }`. The code never changes; the message follows `Accept-Language` and its sentence is in `src/shared/infrastructure/messages.ts`, in the three languages.
- Code and identifiers in English.
- Conventional Commits, one change per commit.

For a new feature, follow the `nestjs-use-case` skill in `.claude/skills` when it is installed. If a rule and a request conflict, say so before changing the rule.
