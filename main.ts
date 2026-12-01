// Last Words at 1 Percent — a phone's last words as its battery hits 1%.
// Writes exactly one line (no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a spiteful phone spends its final 1% on a farewell sentence
// instead of keeping its owner alive for the 6 a.m. alarm. Setup in the
// first clause, punchline in the second. No charger-begging, no promise
// to be good next time: the phone chooses petty revenge as its last act.
const LINE =
  "I'm spending my last 1% on this sentence instead of your 6 a.m. alarm. Good luck Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: exactly one line, 1-159 chars, no trailing newline.
if (LINE.length < 1 || LINE.length > 159 || LINE.includes("\n")) {
  throw new Error(`line gate failed: ${LINE.length} chars`);
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
