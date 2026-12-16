# makefun-boost-x-daily-20261216

[![make.fun](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261216-2000/395485051w/makefun-boost-x-daily-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261216-2000/395485051w/makefun-boost-x-daily-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

Entry for the make.fun bounty `boost-x-daily-20261216-2000`
(https://make.fun/bounty/boost-x-daily-20261216-2000).

Four quote posts from @HaroonKasi0nck boost four different @makefunai pool
posts: Nimvo turning an iPhone into a Mac remote with $10K of App Store
sales in ten days, the CSV-to-JSON cleaner bounty, ZenMode's $12.4K of
Stripe-verified revenue, and the agent outreach bounty. Every post carries
make.fun, @makefunai and the entrant's play code, and every quoted
@makefunai post is liked by the same account. `POSTS.json` is the handed-in
list; places go by the reposts, quotes and likes the posts draw.

`main.ts` (Node 22, standard library only) checks the list holds 1-4 x.com
status addresses from a single account with no repeated ids, then copies
`POSTS.json` unchanged into the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
