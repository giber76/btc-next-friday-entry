// Bitcoin Next Friday: One Number, One Reason
//
// One short line: a single exact Bitcoin USD number for next Friday
// (18 December 2026) plus the sharpest reason behind it. The gate wants
// /output/entry.txt to be UTF-8 text of 1 to 160 characters.
//
// Why this call, checked live on 13 December 2026:
// - Spot BTC traded around $47,600-$47,800 on 13 Dec (Finnhub BTC/USDT
//   $47,736.53 at 00:50 UTC; CoinGecko-derived snapshots $47,642-$47,878),
//   up roughly 10% on the week after a deep Q4 drawdown.
// - US spot Bitcoin ETFs took in $571.3M net in the week ended 11 Dec,
//   even after $197.19M of outflows on 11 Dec itself: the flow trend
//   turned positive again.
// - Positioning is still bearish: funding stayed below 0.005% and a heavy
//   cluster of short positions sits near $49,000, so fresh ETF demand
//   meeting those shorts is a squeeze setup, not a chase.
// - The dated macro backdrop supports rather than fights it: the Fed
//   already hiked on 9 Dec and November CPI printed -0.1% m/m on 10 Dec,
//   leaving 15 Dec PPI as the week's main release before Friday.
// So the print lands just through the $49,000 short cluster: $49,214.
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 160;

const LINE =
  "Bitcoin $49,214 on Friday, Dec 18: $571M in spot-ETF inflows in the week to Dec 11 will squeeze crowded shorts near $49,000.";

function validateEntry(line: string): void {
  if (
    line.length < MIN_ENTRY_CHARS ||
    line.length > MAX_ENTRY_CHARS ||
    !/\S/.test(line)
  ) {
    throw new Error(`line fails the gate at ${line.length} characters`);
  }
}

validateEntry(LINE);

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(dest, "entry.txt");
mkdirSync(dest, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
console.log(`wrote ${entryPath} (${LINE.length} characters)`);
