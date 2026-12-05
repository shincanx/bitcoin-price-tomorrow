// Bitcoin Price Tomorrow: One Number, One Reason
// Entry: a program that writes one exact Bitcoin price call plus one
// sentence of reasoning to /output/entry.txt.
//
// The call targets the Binance BTC/USDT daily close at 00:00 UTC on
// 2026-12-07 (the day after the entry deadline, 2026-12-06 16:05 UTC).
//
// Anchor (checked 2026-12-05 23:27 WIB / 16:27 UTC, CoinGecko):
// BTC $42,443, -16.65% in 24h, 24h range $41,034 - $50,727.
// Thesis: after a 16.6% one-day liquidation flush, thin weekend
// liquidity keeps price chopping sideways; the $41,034 low holds and
// the $45,000 round-number resistance is too far to reclaim in a day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "$42,900 — After a 16.6% one-day flush to the $41,034 low, thin weekend liquidity keeps Bitcoin chopping sideways: the low holds, and $45,000 resistance is too far to reclaim in a day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length + 1} bytes to ${join(outDir, "entry.txt")}`);
