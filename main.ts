import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Price Call: One Number, One Case.
// Call built from live CoinGecko data, 5 Dec 2026 13:47 WIB:
// BTC $44,578, -14.86% in 24h, high $52,504, crash bottom $43,300 at
// 09:00 WIB, then five hours of higher lows into the 21:00 WIB target.

const ENTRY =
  "BTC/USD at 21:00 WIB, 5 Dec 2026: $46,000. A -15% flush from $52,504 bottomed at $43,300 at 09:00 WIB; since then five hours of higher lows have lifted price to $44,578. Post-flush relief drifts toward the $46,000 round level. A drop below $43,300 voids the call.";

// Competition gate: /output/entry.txt must be UTF-8, 1-280 characters,
// and not whitespace-only. Fail loudly rather than write an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(
    `Invalid entry text: ${ENTRY.length} chars (gate is 1-280, non-whitespace)`,
  );
}

const outDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
