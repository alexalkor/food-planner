# Notes for AI coding agents (Claude Code and similar)

Human contributors: see [CONTRIBUTING.md](CONTRIBUTING.md). The same rules apply.

## Git: merge automatically (the owner's rule for all repos)
When a change is finished and its checks pass, push it and merge it into
`main` without asking, then tell the owner what was merged. Ask first only when
the change would affect something live right away: deploying, changing
passwords, tokens or secrets, deleting data, or changing scheduled tasks.

## Public site, private data (read before any change)
Everything in this repo is public, and the host deploys the whole repo to
food.alkor.dev on every push to `main`. So:
- **Only public things live here:** the page, `data/foods.js` (food database,
  meal tags, combos), `data/plan.js` (the published weekly plan and its
  targets: kcal and macro split) and `api/`.
- **Never put personal data here:** what anyone actually ate, weight, profile,
  history or advice. The owner keeps those in a separate private repo
  (`food-data`), which has its own instructions.
- Run `node scripts/check.mjs` and `node --test tests/*.test.mjs` before every
  push (CI runs both). It checks
  that the data files load, every food id exists, and that no personal files,
  fields, keys or emails slipped in.
- Update the plan by editing `data/plan.js` (`template` = a normal week,
  `weeks` = overrides for a specific Monday, `updated` = date). The Today view
  reads it; visitors' own edits in their browser never change it.
- The owner handles keys and secrets: the Gemini config lives on the server
  only, outside the web root, and is git-ignored. Never ask to see it.

## Names, pictures, calories and the plan
Follow "Rules for names, pictures and the plan" in [CONTRIBUTING.md](CONTRIBUTING.md)
for every food, dish and plan change. In short:
- One short name per meal, on one line; the end of a long name is dropped.
- One row of pictures under it that match the food names. Main foods first, the
  smallest hide behind "+2" when the row is full.
- Calories match the macros and a public source, per portion and per 100 g.
- The plan: simple classic dishes, varied days, shawarma and pizza never in one
  meal, each day within 10% of the target. After any change to foods or dishes,
  look at the day totals again.
- Before changing `template`: old one into `previous`, then raise `updated`.

## Code rules
- No inline `<script>` and no scripts from other sites: the pages carry a
  Content-Security-Policy with `script-src 'self'`. App code is in `js/`
  (`start.js` loads it in order after the data files); third-party libraries are
  copied unmodified into `vendor/` with their license file. `check.mjs`
  enforces this.
- Every text goes through `t('key')` with all 4 languages in `js/strings.js`. Text
  from people, links or the AI is shown with `textContent` (exports: `esc()`).
- AI proposals pass `checkProposals()` and are applied only by a click, with Undo.
- No keys, tokens, email addresses, server paths, hosting-panel links or
  private URLs in any file, commit message or PR text.
- Licenses: code MIT, `data/foods.js` CC BY 4.0 (see `LICENSE`). New foods
  need public sources (labels, USDA, Open Food Facts); never copy shop photos,
  descriptions or prices.

## GitHub Actions: stay inside the free plan (owner's rule for all repos)
The account is on GitHub Free with a $0 Actions budget: 2,000 minutes and
0.5 GB of Actions storage a month (saved files from workflows and GitHub
Packages share it). Going over blocks Actions until the 1st of the month.
- Don't save build files with `actions/upload-artifact` unless a person needs
  to download them. If one is needed: set `retention-days: 3` (or less), save
  only what's needed, and prefer saving only on failure (`if: failure()`).
- Never save a full build just to pass it to another job or workflow; build it
  again there instead.
- Prefer Cloudflare (Workers Builds / Pages) or the host's own Git deploy for
  building and deploying, not GitHub Actions.
- Scheduled workflows: at most daily, and short. No publishing to GitHub
  Packages.
- The repo's default "Artifact and log retention" is 7 days (Settings →
  Actions → General). Don't raise it.

## Checks and safety
- Run `sh scripts/check.sh` before every push (CI runs the same file). Fix the cause of a failure; never skip a check or retry it into green, because a green that means nothing hides real breakage.
- Once per clone: `git config core.hooksPath .githooks`, so a failing check stops the push. It switches off `.git/hooks`, so copy any hooks found there into `.githooks` first.
- To try the change as a user would, follow `.claude/skills/verify/SKILL.md`.
