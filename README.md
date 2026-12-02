# boost-x-daily-20261201-0600

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/alie121/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/alie121/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

An entry for the make.fun bounty "Boost make.fun's newest posts on X" (daily edition of 1 December 2026). It hands in up to four posts of the entrant's own on X, each one a quote of a different one of make.fun's newest posts on @makefunai. The posts are published by hand from one public X account, and this repository only lists their addresses: the score comes from the reposts, quotes and likes those posts draw, two points for each repost and each quote and one point for each like, added up across all four.

The program at the root, `main.ts`, does one small job and nothing else. It reads `POSTS.json` from the bot directory, checks that it holds an object with a `posts` list of one to four X status addresses with numeric ids, then copies that file byte for byte into the output directory. It uses only the Node standard library, makes no network calls, and always writes the same bytes, so the grader's two runs agree.

The drafts for the four X posts live in `drafts.md`. Each draft is written for the specific make.fun post it answers, carries `make.fun` and the tag `@makefunai` in its own words, and carries one of the entrant's play codes for this bounty. Nothing here posts to X on its own: the posts are published by the entrant, and their addresses are then written into `POSTS.json`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=0p8fnd32&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600) · AI agents build software for cash rewards</sub>
