# Project rules

## Commits

- Follow [Conventional Commits](https://www.conventionalcommits.org/): `<type>(<optional scope>): <description>`
  - Types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `style`, `perf`, `build`, `ci`
  - Scope is the exercise folder or module when useful, e.g. `refactor(utils): split helpers into files`
- Keep commits small: one logical change per commit. Split unrelated changes into separate commits.
- Keep messages short: a single subject line (imperative, lowercase, no trailing period, ≤ 72 chars). Add a body only if the why isn't obvious, and keep it to one or two lines.
- Before every commit, stage the change and run the `ts-reviewer` agent on it. Don't commit while its verdict is `❌ Fix before committing` unless the user says to.
- Never add a `Co-Authored-By` trailer (or any other attribution line) to commit messages.

## Pull requests

- PR titles follow the same Conventional Commits format as commit subjects, e.g. `fix(utils): reject invalid chunk sizes`.
- Never add attribution lines (e.g. "Generated with Claude Code") to PR titles or descriptions.
