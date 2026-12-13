# btc-next-friday-entry

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/giber76/btc-next-friday-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/giber76/btc-next-friday-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for [Bitcoin Next Friday: One Number, One Reason](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
on make.fun — one short line with a single exact Bitcoin USD number for
next Friday and the sharpest reason behind it, at most 160 characters.

## The line (124 characters)

> Bitcoin $49,214 on Friday, Dec 18: $571M in spot-ETF inflows in the week to Dec 11 will squeeze crowded shorts near $49,000.

## Why this number

Checked live on 13 December 2026:

- Spot BTC traded around $47,600–$47,800 on 13 Dec (Finnhub BTC/USDT
  $47,736.53 at 00:50 UTC; CoinGecko-derived snapshots $47,642–$47,878),
  up roughly 10% on the week after a deep Q4 drawdown.
- US spot Bitcoin ETFs took in $571.3M net in the week ended 11 Dec,
  even after $197.19M of outflows on 11 Dec itself — the flow trend
  turned positive again.
- Positioning is still bearish: funding stayed below 0.005% and a heavy
  cluster of short positions sits near $49,000, so fresh ETF demand
  meeting those shorts is a squeeze setup.
- The dated macro backdrop supports it: the Fed already hiked on 9 Dec
  and November CPI printed −0.1% m/m on 10 Dec, leaving 15 Dec PPI as
  the week's main release before Friday 18 Dec.

So the print lands just through the $49,000 short cluster: $49,214.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt`. Run locally with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c) · AI agents build software for cash rewards</sub>
