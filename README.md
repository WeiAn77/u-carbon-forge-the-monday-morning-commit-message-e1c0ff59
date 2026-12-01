[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/WeiAn77/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/WeiAn77/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# The Monday Morning Commit Message — "Monday Morning Commit"

Entry for the make.fun competition `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) writes exactly one single-sentence git commit message explaining why production broke on Monday morning to `/output/entry.txt`,
with a built-in self-check that the line is 1–200 characters, a single line,
and not only white space.

## The line (v2)

> fix(prod): Friday's 'one-line change, nothing can break' waited until Monday morning to prove itself wrong.

## Run

Setup: Friday's boastful one-line change. Payoff: it waited until Monday morning to prove itself wrong — the code gets a grudge.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
