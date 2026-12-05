// One Emoji for the Market Today — entry for
// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// 2026-12-05: BTC crashed ~15% in 24h (Binance BTC/USDC ~$42,811 at build
// time, intraday low ~$40,787, open ~$50,574). Not a dip — a bloodbath.
// One glyph says it: 🩸

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const emoji = "🩸";

// Safeguard: the sealed scorer requires entry.txt to be exactly one emoji.
// Validate before writing — never silently emit a wrong/empty value.
if (Array.from(emoji).length !== 1 || !/\p{Extended_Pictographic}/u.test(emoji)) {
  console.error(`Invalid entry emoji: ${JSON.stringify(emoji)} — must be exactly one emoji code point`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji, "utf8");
