// One Line You Say to Your Alarm Clock — make.fun one-liner entry.
// Writes the bargaining line muttered half asleep, one line of 1-160
// characters, to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Five more minutes, and tonight I'll stop setting you like a liar who believes tomorrow-me has discipline.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, outside 1-160`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
