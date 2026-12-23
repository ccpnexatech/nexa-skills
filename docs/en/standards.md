# Development standards

*[Português](../pt-BR/padroes.md)*

The standards behind all four templates. Whenever possible a tool enforces the rule, because a rule that is only written gets lost.

## Rules

1. **The domain does not know the framework.** Business rules run in tests without a database, HTTP or a screen.
2. **A use case does one thing** and does not call another use case.
3. **Modules and features do not import each other.** What two of them need moves up to `shared`.
4. **Wiring lives in one place:** the provider in Laravel, the module in NestJS, the container in the app, the page in Next.js.
5. **One name everywhere.** If the API says `appointment`, the app and the site say `appointment`. Code in English; interface text in the audience's language.
6. **Every input is validated at the edge,** including the API's response.
7. **Expected errors have a stable code.** The API returns `{ "error": { "code", "message" } }`, and the screen picks its text from the code.
8. **The database guarantees uniqueness and balances.** A check in code loses to two simultaneous requests.
9. **Dates are instants with a timezone.** The screen converts to the person's timezone. Money is an integer, in cents.
10. **The same command runs on your machine and in CI.**
11. **Website and app share one design base.** Colors, icons, sentences and motion times come from `design-system/`, and tests refuse what strays from it.
12. **The API answers in the client's language.** The error code is fixed; the sentence follows `Accept-Language`.

## What to avoid

| Incorrect pattern | What happens | Do this |
|---|---|---|
| User text in `innerHTML` | Whoever types can inject HTML and scripts | `textContent`, or the framework |
| Empty `catch {}` | The failure disappears and nobody finds out | Handle it, tell the person or log it |
| API key in `localStorage` or a public variable | Any script on the page can read it | Keep the key on the server |
| Login decided in the browser | Changing one value lets anyone in | Session validated on the server |
| CI with `npm ci` and no lockfile in the repository | The pipeline always fails | Commit the lockfile |
| Tests that no CI runs | They break unnoticed | CI from the first commit |
| A screen with hundreds of lines | Rules, data and layout change together | Container, screen and components |
| `any`, `@ts-ignore`, lint exception lists | The error only moves | Fix the type or the cause |
| Two libraries for the same job | Two caches and two behaviors | Finish the migration first |
| `dist/` or `.env` in Git | Conflicts on every change, or a leak | `.gitignore` and `.env.example` |
| AI model fixed in code | The app stops when the model is retired | Environment variable and periodic review |

## Commits and review

Conventional Commits, one change per commit. The pull request says what changed, why, and how it was verified. A decision that is hard to undo gets a short ADR.
