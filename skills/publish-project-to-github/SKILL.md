---
name: publish-project-to-github
description: "Prepare a local project and publish it as a new, clean GitHub repository, with an audit for secrets, README, license, CI and verification. Use for \"sobe no GitHub\", \"open source\" and making a repository public."
license: MIT
metadata:
  adapted-from: https://github.com/MengTo/Skills/tree/main/agent-skills/codex/publish-project-to-github
  category: deliver
  templates: web-nextjs mobile-expo backend-nestjs backend-laravel
---

# Publish to GitHub

Creating the repository, making it public and deploying a site are separate steps. Do the ones the user asked for, and confirm public visibility if it was not stated.

## 1. Audit the folder

Read the project, its history and its remotes. Block publication while any of these is true:

- secrets in files **or in the Git history** (`gitleaks git` and `gitleaks dir .`, or a pattern search);
- `.env`, keys, databases, exports, client or employer code, or personal data;
- images, fonts or text without permission to redistribute;
- unclear ownership of the code.

Deleting a secret in a new commit does not remove it from history. The secret must be revoked. If the history is not clean, publish from a fresh repository with only the reviewed files.

Large files, absolute user paths and broken links do not block, but fix them.

## 2. Make it usable

- **README:** what it does in one sentence, a real screenshot if it is visual, how to run it, how it is organized, limits and credits. Run every command you write there.
- **License:** without one, others may not reuse the code. If the user wants reuse and did not choose, ask which. Keep the notices of any code you adapted.
- **CI:** the same check that runs locally.
- `.gitignore`, and `.env.example` without real values.

## 3. Verify from a clean copy

Clone into a new folder, install, and run the checks there. This catches files that exist only on your machine.

## 4. Create and push

```bash
gh auth status
gh repo view OWNER/NAME   # must not exist yet
git status --short        # must be empty
git ls-files              # every file that will be published
git log --oneline         # and every commit
gh repo create OWNER/NAME --private --source=. --remote=origin --push
```

Use `--public` when public was authorized. Otherwise create it private, review it on GitHub, and then change visibility. Never force-push or replace an existing remote to make a push succeed.

## 5. Read it back

Open the repository as a visitor: visibility, default branch, README images and links, license detected, CI result. For GitHub Pages, wait for the build, open the final address and check that assets load under `/NAME/`.

Report the link, the commit, the CI state, and what was not verified. "Pushed", "CI passed" and "site live" are three different facts.

## Example

An audit that blocks, and what unblocks it:

| Found | Where | Decision |
|---|---|---|
| `API_KEY=...` | commit `a1b2c3d`, removed later | Block. Revoke the key, then publish from a fresh repository |
| `clients.csv` | `data/` | Block. Replace it with invented rows |
| `/home/ana/projects` | `scripts/build.sh` | Fix, use a relative path |
