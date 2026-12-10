# Conversation log: utils refactor and project standards

Working session with Claude Code on `07-utils-review`, exported on 2026-12-10.
User messages are quoted as typed. Claude's replies are condensed to what was done, what was found and what was decided. Tool output is left out.

---

## 1. Split the helpers into one file per function

> lets refactor the @07-utils-review/src/utils.ts please split the helpers in a different files, one function per file
>
> could you re-autentticate?

**Claude:**
- **Re-authentication:** not possible from a non-interactive session. The Postman MCP server had to be signed in again with `/mcp` or `claude mcp`. The artifacts server rejected the session credential (HTTP 401) and would retry once the credential refreshed.
- **Refactor:** moved `slugify`, `formatDuration`, `parseIsoDate` and `chunk` into their own files in `src/`. `utils.ts` became a barrel that re-exports them, so existing imports kept working. 8 tests passed and `tsc` was clean.
- **Bugs found but not fixed yet:**
  - `formatDuration` has no hours.
  - `formatDuration` can print `1m 60s`.
  - `chunk` loops forever when `size <= 0`.

## 2. Split the tests too

> not yet, please refactor the test files also

**Claude:** split `utils.test.ts` into `slugify.test.ts`, `formatDuration.test.ts`, `parseIsoDate.test.ts` and `chunk.test.ts`. Each one imports from its own module. Removed the old file and updated the README. 4 files and 8 tests passed.

## 3. Push to GitHub

> ok, I´ve created this repo, https://github.com/leandrocunha/audacity-assesment, let's push the code there

**Claude:** turned the `audacity` folder into a git repo, with `07-utils-review/` as a subfolder. Added a `.gitignore` for `node_modules/`, `.DS_Store` and `*.zip`, which left out the original exercise zip. Committed and pushed to `main`. Noted that the repo is public.

## 4. Commit rules

> let's create some rules for this project ok? First we will use the Conventional Commits rules, every commit should be small, and not verbose. And do use the Co-Authored flag

**Claude:** created `CLAUDE.md` with these rules:
- Conventional Commits
- small commits
- short, single-line messages
- the user's rule about a `Co-Authored-By` line, which Claude first took as "always add it"

> ok, update the previous commit message

**Claude:** amended the first commit to `refactor(utils): split helpers and tests into one file each` and force-pushed.

> I´m still seeing he Co-Authored …

**Claude:** the rule had been misread. The user meant *no* co-author line. Removed it from the commit, force-pushed again, and changed the rule in `CLAUDE.md` to "never add attribution lines".

> thanks for the ammend. Now commit the rules at @CLAUDE.md
>
> yep

**Claude:** committed `docs: add project commit rules` and pushed it.

## 5. A TypeScript reviewer agent

> now help me to create a agent specilized in Typescript/Javascript to review every code change. We will call him before every commit

**Claude:** created `.claude/agents/ts-reviewer.md`. It is a read-only reviewer that:
- reviews the staged diff and reads the changed files in full
- runs `tsc` and `npm test` in each exercise folder the change touches
- checks correctness, then type safety, tests, API and structure, and readability
- returns a ✅ / ⚠️ / ❌ verdict with `file:line` findings

Added a `CLAUDE.md` rule: run `ts-reviewer` on the staged change before every commit, and don't commit on ❌.

> yep

**Claude:** committed `chore: add ts-reviewer agent` and `docs: require ts-reviewer before commits` and pushed them. The agent wasn't loaded in that session yet; both commits were Markdown only.

## 6. Fix `chunk` (PR #1)

> Nice, let's do it for the @07-utils-review/src/chunk.ts and open a PR in case of any necessity

**Claude:**
- **Problem:** testing showed `size <= 0` hangs, `NaN` returns `[[]]`, and `1.5` returns uneven chunks.
- **Fix:** on branch `fix/chunk-invalid-size`, `chunk` now throws a `RangeError` unless `size` is a positive integer. Added tests.
- **Review:** `ts-reviewer` said ✅ and suggested a test for `chunk([], 0)`, which was added.
- **Result:** committed `fix(utils): reject invalid chunk sizes` and opened **PR #1**. The user merged it.

## 7. Pull request template (PR #2)

> Cool, It´s approved. Let`s enhance our standards and help me to create e PR_TEMPLATE
>
> yes

**Claude:** added `.github/pull_request_template.md`, which GitHub fills in for every new pull request. It has these sections:
- What
- Why
- Behaviour changes
- How it was tested
- Checklist

`ts-reviewer` said ⚠️ because the checks only work from inside an exercise folder. The template was changed to say so. Committed `docs: add pull request template` and opened **PR #2**.

> add this rule to keep the consistency
>
> yes

**Claude:** added a `CLAUDE.md` rule that PR titles follow Conventional Commits. `ts-reviewer` said ✅. Committed `docs: require conventional pr titles` to PR #2.

> good catch, let's avoid to mention Generated with Claude Code in the PR also

**Claude:** added a rule forbidding attribution lines in PR titles and descriptions, and updated the template checklist to match. `ts-reviewer` said ⚠️ because the checklist left out the PR title; the wording was fixed. Committed `docs: forbid attribution in prs` to PR #2. The user merged it.

## 8. Fix `formatDuration` (PR #3)

> it's merged, let check the @07-utils-review/src/formatDuration.ts function

**Claude:** tested the function with a range of inputs:

| Input (ms) | Output |
|---|---|
| `3_723_000` | `62m 3s` (the doc comment says `1h 2m 3s`) |
| `119_600` | `1m 60s` |
| `-5_000` | `-1m -5s` |
| `NaN` | `NaNm NaNs` |

Claude proposed rounding to whole seconds first, adding hours and throwing a `RangeError` on invalid input. It asked how zero units in the middle should look.

> keep every unit to be more clear to the users

**Claude:**
- **Fix:** on branch `fix/format-duration`, rewrote `formatDuration`. Output now looks like `1h 0m 5s` and `2m 0s`, and negative, `NaN` and infinite input throw a `RangeError`.
- **Review:** `ts-reviewer` said ready to commit. Its notes:
  - Negative input now throws, which changes behaviour for callers. This was documented in the PR.
  - Huge values print in exponent form. Ignored as unrealistic.
  - It suggested test cases for `-0.4` and negative infinity, which were added.
- **Result:** 31 tests passed. Committed `fix(utils): add hours and fix rounding in formatDuration` and opened **PR #3**, which has a before-and-after table. The user merged it.

## 9. Export

> now could you export our conversation in put it in a md file inside a doc folder?

**Claude:** wrote this file to `doc/conversation.md`.

---

## Decisions

| Decision | Where it lives |
|---|---|
| One function per file, each with its own `*.test.ts`. `utils.ts` re-exports them | `07-utils-review/src/` |
| Conventional Commits; small commits; short messages | `CLAUDE.md` |
| No attribution lines in commits, PR titles or PR descriptions | `CLAUDE.md`, PR template |
| Run `ts-reviewer` before every commit; don't commit on ❌ unless the user says to | `CLAUDE.md`, `.claude/agents/ts-reviewer.md` |
| PR titles follow Conventional Commits | `CLAUDE.md`, PR template |
| Invalid arguments to helpers throw a `RangeError` | `chunk.ts`, `formatDuration.ts` |
| `formatDuration` shows every unit below the largest one (`1h 0m 5s`) | `formatDuration.ts` |
