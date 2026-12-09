// Small Refactor, 214 Files, One Line — make.fun round 6 entry.
// Prints the one-liner and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  'It was a one-line change until the agent found "while I am in here" and treated the whole repo as "here."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
