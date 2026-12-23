---
name: workflow-ship-change
description: "Take a finished change in an existing repository through verification, commit, pull request and deploy, confirming each step. Use when the user says \"commita\", \"abre o PR\", \"publica essa mudança\" or \"ship it\". To create a new GitHub repository, use publish-project-to-github."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/workflow/workflow-ship-change
  category: deliver
  templates: web-nextjs mobile-expo backend-nestjs backend-laravel
---

# Ship a change

Do only the steps that were asked. "Commit" is not permission to push, and "push" is not permission to deploy. The project's own `AGENTS.md` or `CONTRIBUTING.md` decides branches, commit style and release process.

## 1. Look

`git status`, `git diff`, the current branch and the remote. Fetch and see whether the base moved. Changes you did not make stay out of the commit and stay intact.

## 2. Verify

Run the project's full check (`make check`, `npm run check`, `composer check`). For visible changes, open the result. If something fails, find out whether it failed before your change, and say which.

## 3. Commit

- Branch from the default branch unless the project works on it directly.
- Stage explicit paths. Read `git diff --cached` before committing.
- Never commit credentials, `.env` files, dependencies or build output.
- One purpose per commit, in the project's style. With Conventional Commits: `fix(booking): keep typed data when the slot is taken`.

## 4. Pull request

Rebase or merge as the project does, and resolve conflicts keeping both intentions. Describe what changed, why, how it was verified and any risk, with screenshots for UI. After pushing, confirm the remote has your commit and watch the pipeline.

## 5. Deploy

Deploy only what is on the agreed branch, to the environment that was named. Prefer a preview first. Then open the real address and exercise the changed flow. A successful command is not proof that the site works.

If production breaks, say so immediately, with the evidence and the way back.

## Stop and ask

Force push, rewriting shared history, deleting branches or data, changing visibility, access, domains or billing, running migrations that lose data, or skipping a failing check. If a permission or protection blocks you, report it. Do not look for a way around it.

## Example

Request: "commit and open the PR". The answer ends like this:

> Committed and pushed `fix/slot-taken` (2 commits). PR open, not merged. `npm run check` passed here; the pipeline is still running. I opened the booking screen and forced the taken slot: the form kept the data. Not tested on a phone. Nothing was deployed.

## Report

What is committed, pushed, merged and live, as separate facts with links. Then what was verified, and what was not.
