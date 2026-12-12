# thine-parity-verify

Public fixture for **Thine Agents Window** verification of claimed Cursor/Grok Build parity (1,622 items), focused on **bug fixes** and **new features**.

Repo: https://github.com/Jubayer1228/thine-parity-verify

## Status (PR branch)

Seed bugs and features are **fixed** on `fix/parity-bugs-and-report` (see [PR #1](https://github.com/Jubayer1228/thine-parity-verify/pull/1)):

1. ~~BUG: `average()` off-by-one~~ — fixed (divides by `length`)
2. ~~BUG: `sortByScore()` ascending~~ — fixed (descending by score)
3. ~~BUG: `parseTags()` drops leading `#`~~ — fixed
4. ~~FEATURE: `formatReport()` stub~~ — markdown with title + average
5. ~~FEATURE: CLI summarize~~ — `node src/cli.js summarize <file.json>`

`main` still has the intentional broken seed for re-runs. CI: `npm test` (4 tests).

## Bug Hunter

See `BUG-HUNTER.md` on the fix branch.
