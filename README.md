# thine-parity-verify

Public fixture for **Thine Agents Window** verification of claimed Cursor/Grok Build parity (1,622 items), focused on **bug fixes** and **new features**.

## Known issues (for agents)

1. **BUG:** `average()` divides by `length - 1` (off-by-one) — inflates averages.
2. **BUG:** `sortByScore()` sorts ascending instead of descending.
3. **BUG:** `parseTags()` drops the first tag when input starts with `#`.
4. **FEATURE:** `formatReport()` is stubbed — should return a markdown summary with title, avg score, and tag list.
5. **FEATURE:** Add `CLI` `node src/cli.js summarize <file.json>` that prints the report.

## CI

GitHub Actions runs `npm test`. Fix bugs until green, then implement features and open a PR.
