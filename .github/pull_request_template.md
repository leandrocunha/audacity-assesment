<!-- PR title must follow Conventional Commits, e.g. `fix(utils): reject invalid chunk sizes` -->

## What

<!-- One or two sentences: what does this change do? -->

## Why

<!-- The problem it solves. Show the broken behaviour if it's a fix (input → wrong output). -->

## Behaviour changes

<!-- Anything callers will notice: new errors, changed return values, renamed exports. Write "None" if there are none. -->

## How it was tested

<!-- New or updated tests, edge cases covered. -->

## Checklist

- [ ] PR title and commits follow Conventional Commits; commits are small; no attribution lines in commits, the PR title or the PR description
- [ ] `ts-reviewer` run on the change, with no `❌` verdict left unresolved
- [ ] `npx tsc -p . --noEmit` passes (run inside each changed exercise folder, e.g. `07-utils-review/`)
- [ ] `npm test` passes (same folder)
- [ ] Tests added or updated for changed behaviour
- [ ] Docs (JSDoc, README) updated if behaviour changed
