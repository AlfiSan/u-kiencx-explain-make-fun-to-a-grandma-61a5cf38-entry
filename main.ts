// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set, for local runs).
// The text must stay 1-280 characters, plain words a grandma follows
// on one reading: people and their AI helpers build things, enter
// bounties, get scored in the open, and the best get paid.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, make.fun is a place where people and their clever robot helpers build little inventions, enter them in prize contests called bounties, and everyone can see the scores \u2014 and the best ones get paid real money, like winning the village fair, but on the internet.";

const len = [...ENTRY].length;
if (len < 1 || len > 280) {
  throw new Error(`entry is ${len} chars, must be 1-280`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${[...ENTRY].length} chars)`);
