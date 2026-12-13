// Bitcoin Next Friday: One Number, One Reason
// Writes a single prediction line to /output/entry.txt.
// The line is a fixed, hand-written call: one exact BTC USD price for
// Friday 2026-12-18 plus the single concrete reason behind it.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Bitcoin $49,500 next Friday: ETF buyers took in $809 million in three days and absorbed the $46,400 dip, so the bid grinds toward the $51,800 realized price.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
